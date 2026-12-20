/**
 * Thin wrapper around the Rust/WebAssembly engine (engine/src/lib.rs).
 * The engine speaks JSON strings; this file gives it typed TypeScript functions.
 */
import init, { rankCareers, buildPlan, engineVersion } from "../engine/pkg/techpath_engine.js";
import type { Career, Match, Plan, Trait, WorkStyle } from "./types";

export interface Profile {
  traits: Partial<Record<Trait, number>>;
  code: number;
  math: number;
  style: WorkStyle | null;
}

let ready: Promise<void> | null = null;

/** Load and instantiate the .wasm module once. */
export function loadEngine(): Promise<void> {
  ready ??= init().then(() => undefined);
  return ready;
}

export function rank(careers: Career[], profile: Profile): Match[] {
  const input = careers.map(({ id, traits, code, math, style }) => ({ id, traits, code, math, style }));
  return JSON.parse(rankCareers(JSON.stringify(input), JSON.stringify(profile))) as Match[];
}

export function plan(baseMonths: number, hoursPerWeek: number, stage: string): Plan {
  return JSON.parse(buildPlan(baseMonths, hoursPerWeek, stage)) as Plan;
}

export function version(): string {
  return engineVersion();
}
