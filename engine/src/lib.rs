//! TechPath engine: ranks tech careers against a user's profile and
//! builds a phased learning timeline. Compiled to WebAssembly and called
//! from the TypeScript front end with JSON strings.

use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use wasm_bindgen::prelude::*;

/// The parts of a career the engine needs for matching.
#[derive(Debug, Deserialize)]
pub struct CareerInput {
    pub id: String,
    pub traits: HashMap<String, f64>,
    pub code: i32,
    pub math: i32,
    pub style: Vec<String>,
}

/// The user's answers, already turned into trait weights by the front end.
#[derive(Debug, Deserialize)]
pub struct Profile {
    pub traits: HashMap<String, f64>,
    pub code: i32,
    pub math: i32,
    pub style: Option<String>,
}

#[derive(Debug, Serialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct Match {
    pub id: String,
    pub score: f64,
    /// 0-100 relative fit, used for the animated meter.
    pub fit: u8,
    /// Trait keys that contributed most, strongest first.
    pub top_traits: Vec<String>,
    pub style_fit: bool,
    pub code_fit: bool,
    pub math_fit: bool,
}

#[derive(Debug, Serialize, PartialEq)]
#[serde(rename_all = "camelCase")]
pub struct Plan {
    pub total_months: f64,
    /// (start, end) in months for each phase.
    pub phases: Vec<(f64, f64)>,
}

/// Share of the total time spent in each of the four roadmap phases.
pub const PHASE_SPLIT: [f64; 4] = [0.2, 0.35, 0.3, 0.15];

const CODE_SHORTFALL_PENALTY: f64 = 5.0;
const CODE_SURPLUS_PENALTY: f64 = 1.5;
const MATH_SHORTFALL_PENALTY: f64 = 4.0;
const STYLE_BONUS: f64 = 4.0;

/// How much faster or slower someone gets job-ready from each starting point.
pub fn stage_factor(stage: &str) -> f64 {
    match stage {
        "school" => 1.2,
        "uni-tech" => 0.7,
        "in-tech" => 0.6,
        _ => 1.0,
    }
}

/// Score a single career against a profile.
fn score_one(c: &CareerInput, p: &Profile) -> (f64, Vec<(String, f64)>, bool, bool, bool) {
    let mut score = 0.0;
    let mut contrib: Vec<(String, f64)> = Vec::new();

    for (trait_key, weight) in &c.traits {
        let s = weight * p.traits.get(trait_key).copied().unwrap_or(0.0);
        if s > 0.0 {
            contrib.push((trait_key.clone(), s));
        }
        score += s;
    }

    let code_diff = c.code - p.code;
    if code_diff > 0 {
        score -= code_diff as f64 * CODE_SHORTFALL_PENALTY;
    } else {
        score -= (-code_diff) as f64 * CODE_SURPLUS_PENALTY;
    }

    let math_diff = c.math - p.math;
    if math_diff > 0 {
        score -= math_diff as f64 * MATH_SHORTFALL_PENALTY;
    }

    let style_fit = p.style.as_ref().map_or(false, |s| c.style.contains(s));
    if style_fit {
        score += STYLE_BONUS;
    }

    // Strongest first; ties broken by name so results are stable.
    contrib.sort_by(|a, b| b.1.partial_cmp(&a.1).unwrap().then_with(|| a.0.cmp(&b.0)));
    (score, contrib, style_fit, code_diff <= 0, math_diff <= 0)
}

/// Rank every career for a profile, best first.
pub fn rank(careers: &[CareerInput], profile: &Profile) -> Vec<Match> {
    let mut scored: Vec<_> = careers
        .iter()
        .map(|c| {
            let (score, contrib, style_fit, code_fit, math_fit) = score_one(c, profile);
            (c, score, contrib, style_fit, code_fit, math_fit)
        })
        .collect();

    scored.sort_by(|a, b| b.1.partial_cmp(&a.1).unwrap().then_with(|| a.0.id.cmp(&b.0.id)));

    let max = scored.first().map_or(0.0, |s| s.1);
    let min = scored.last().map_or(0.0, |s| s.1);
    let range = (max - min).max(1.0);

    scored
        .into_iter()
        .map(|(c, score, contrib, style_fit, code_fit, math_fit)| Match {
            id: c.id.clone(),
            score,
            fit: (35.0 + 62.0 * (score - min) / range).round().clamp(0.0, 100.0) as u8,
            top_traits: contrib.into_iter().take(3).map(|(k, _)| k).collect(),
            style_fit,
            code_fit,
            math_fit,
        })
        .collect()
}

/// Build a timeline: base months assume ~10 hours a week from scratch.
pub fn plan(base_months: f64, hours_per_week: f64, stage: &str) -> Plan {
    let hours = hours_per_week.max(1.0);
    let total = (base_months * (10.0 / hours) * stage_factor(stage)).max(2.0);
    let mut cursor = 0.0;
    let phases = PHASE_SPLIT
        .iter()
        .map(|share| {
            let start = cursor;
            cursor += total * share;
            (start, cursor)
        })
        .collect();
    Plan { total_months: total, phases }
}

/* ---------- WebAssembly bindings ---------- */

/// Rank careers. Takes JSON for the careers list and the profile,
/// returns JSON for the ranked matches.
#[wasm_bindgen(js_name = rankCareers)]
pub fn rank_careers(careers_json: &str, profile_json: &str) -> Result<String, JsError> {
    let careers: Vec<CareerInput> = serde_json::from_str(careers_json)?;
    let profile: Profile = serde_json::from_str(profile_json)?;
    Ok(serde_json::to_string(&rank(&careers, &profile))?)
}

/// Build a roadmap timeline. Returns JSON.
#[wasm_bindgen(js_name = buildPlan)]
pub fn build_plan(base_months: f64, hours_per_week: f64, stage: &str) -> Result<String, JsError> {
    Ok(serde_json::to_string(&plan(base_months, hours_per_week, stage))?)
}

/// Engine version, shown in the site footer.
#[wasm_bindgen(js_name = engineVersion)]
pub fn engine_version() -> String {
    env!("CARGO_PKG_VERSION").to_string()
}

#[cfg(test)]
mod tests {
    use super::*;

    fn career(id: &str, traits: &[(&str, f64)], code: i32, math: i32, style: &[&str]) -> CareerInput {
        CareerInput {
            id: id.into(),
            traits: traits.iter().map(|(k, v)| (k.to_string(), *v)).collect(),
            code,
            math,
            style: style.iter().map(|s| s.to_string()).collect(),
        }
    }

    fn profile(traits: &[(&str, f64)], code: i32, math: i32, style: Option<&str>) -> Profile {
        Profile {
            traits: traits.iter().map(|(k, v)| (k.to_string(), *v)).collect(),
            code,
            math,
            style: style.map(String::from),
        }
    }

    fn sample() -> Vec<CareerInput> {
        vec![
            career("data-analyst", &[("data", 3.0), ("business", 2.0), ("logic", 1.0)], 1, 2, &["team", "client"]),
            career("backend", &[("logic", 3.0), ("infra", 2.0), ("data", 1.0)], 3, 2, &["solo", "team"]),
            career("ux-designer", &[("design", 3.0), ("people", 2.0)], 0, 1, &["team", "client"]),
            career("ml-engineer", &[("ai", 3.0), ("data", 2.0), ("logic", 2.0)], 3, 3, &["solo"]),
        ]
    }

    #[test]
    fn data_lover_who_codes_a_little_gets_data_analyst() {
        let p = profile(&[("data", 5.0), ("business", 4.0)], 2, 2, Some("team"));
        let r = rank(&sample(), &p);
        assert_eq!(r[0].id, "data-analyst");
        assert_eq!(r[0].top_traits[0], "data");
        assert!(r[0].style_fit);
    }

    #[test]
    fn coding_shortfall_is_penalised() {
        let score_for = |code: i32| {
            let p = profile(&[("logic", 3.0), ("ai", 3.0)], code, 3, None);
            let r = rank(&sample(), &p);
            let ml = r.into_iter().find(|m| m.id == "ml-engineer").unwrap();
            (ml.score, ml.code_fit)
        };
        let (keen, keen_fit) = score_for(3);
        let (reluctant, reluctant_fit) = score_for(0);
        assert!(keen_fit && !reluctant_fit);
        assert!((keen - reluctant - 3.0 * CODE_SHORTFALL_PENALTY).abs() < 1e-9);
    }

    #[test]
    fn maths_shortfall_flags_math_fit() {
        let p = profile(&[("ai", 6.0)], 3, 1, None);
        let r = rank(&sample(), &p);
        let ml = r.iter().find(|m| m.id == "ml-engineer").unwrap();
        assert!(!ml.math_fit);
    }

    #[test]
    fn fit_is_highest_first_and_in_range() {
        let p = profile(&[("design", 6.0), ("people", 3.0)], 0, 1, Some("client"));
        let r = rank(&sample(), &p);
        assert_eq!(r[0].id, "ux-designer");
        assert_eq!(r[0].fit, 97);
        assert!(r.windows(2).all(|w| w[0].fit >= w[1].fit));
        assert!(r.iter().all(|m| m.fit >= 35 && m.fit <= 97));
    }

    #[test]
    fn plan_scales_with_hours_and_stage() {
        let p10 = plan(10.0, 10.0, "changer");
        assert!((p10.total_months - 10.0).abs() < 1e-9);
        let p20 = plan(10.0, 20.0, "changer");
        assert!((p20.total_months - 5.0).abs() < 1e-9);
        let tech = plan(10.0, 10.0, "in-tech");
        assert!((tech.total_months - 6.0).abs() < 1e-9);
    }

    #[test]
    fn plan_phases_cover_total_in_order() {
        let p = plan(12.0, 10.0, "changer");
        assert_eq!(p.phases.len(), 4);
        assert_eq!(p.phases[0].0, 0.0);
        assert!((p.phases[3].1 - p.total_months).abs() < 1e-9);
        assert!(p.phases.windows(2).all(|w| (w[0].1 - w[1].0).abs() < 1e-9));
    }

    #[test]
    fn plan_has_a_minimum() {
        assert_eq!(plan(1.0, 35.0, "in-tech").total_months, 2.0);
    }

    #[test]
    fn json_round_trip() {
        let careers = r#"[{"id":"a","traits":{"data":3},"code":1,"math":1,"style":["team"]}]"#;
        let prof = r#"{"traits":{"data":2},"code":1,"math":2,"style":"team"}"#;
        let out = rank_careers(careers, prof).unwrap();
        assert!(out.contains("\"id\":\"a\""));
        assert!(out.contains("\"styleFit\":true"));
        let plan_json = build_plan(10.0, 10.0, "school").unwrap();
        assert!(plan_json.contains("\"totalMonths\":12"));
    }
}
