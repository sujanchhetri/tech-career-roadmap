import type { Country } from "../types";

/*
 * Country job market notes. Checked December 2026.
 * Visa rules change often. Each entry links to the official government site.
 */
export const COUNTRIES_UPDATED = "December 2026";

export const COUNTRIES: Country[] = [
  {
    id: "au", name: "Australia", flag: "🇦🇺",
    hubs: ["Sydney", "Melbourne", "Brisbane", "Canberra", "Perth"],
    demand: "Steady demand for cyber security, cloud, data and software roles, with AI skills growing fast. Government and defence work is concentrated in Canberra.",
    routes: [
      { n: "Skills in Demand visa (subclass 482)", d: "Employer-sponsored temporary visa that replaced the TSS visa in December 2024. The employer must pay at least the market rate and the stream's salary threshold." },
      { n: "Skilled Independent / Nominated (189, 190, 491)", d: "Points-tested permanent and regional visas. ICT occupations usually need a skills assessment from the Australian Computer Society (ACS)." },
      { n: "Temporary Graduate visa (485)", d: "Lets graduates of Australian universities work after study, a common first step." }
    ],
    boards: ["SEEK", "LinkedIn", "Indeed", "APSJobs (government)"],
    tips: ["Many government cyber and defence roles need Australian citizenship for security clearance.", "The Essential Eight framework comes up often in security interviews.", "Graduate programs open around February to April for the following year."],
    official: { n: "Department of Home Affairs", u: "https://immi.homeaffairs.gov.au" }
  },
  {
    id: "us", name: "United States", flag: "🇺🇸",
    hubs: ["San Francisco Bay Area", "Seattle", "New York", "Austin", "Boston"],
    demand: "The largest tech market and the highest salaries, but competitive, and sponsoring overseas workers has become more costly and uncertain.",
    routes: [
      { n: "H-1B specialty occupation visa", d: "Employer-sponsored, with an annual lottery. A $100,000 fee on some new petitions was announced in 2025 and extended to September 2027, but courts had blocked it as of late 2026, and a separate fee of about $103,000 has been proposed. Check USCIS for the current position." },
      { n: "F-1 OPT and STEM OPT", d: "Lets graduates of US universities work for a period after study. A common bridge to H-1B." },
      { n: "O-1 and L-1", d: "O-1 for people with extraordinary ability; L-1 for transfers within the same company from an overseas office." }
    ],
    boards: ["LinkedIn", "Indeed", "Wellfound (startups)", "Dice", "USAJOBS (government)"],
    tips: ["Many people get to the US by joining a global company abroad and transferring internally.", "Ask about sponsorship early; many employers no longer offer it.", "Coding interviews (data structures and algorithms) are standard at big tech firms."],
    official: { n: "USCIS", u: "https://www.uscis.gov" }
  },
  {
    id: "ca", name: "Canada", flag: "🇨🇦",
    hubs: ["Toronto", "Vancouver", "Montréal", "Ottawa", "Waterloo"],
    demand: "Strong tech hubs, but in 2026 immigration selection has focused on people already in Canada and on provincial nominees.",
    routes: [
      { n: "Express Entry (permanent residence)", d: "Points-based (CRS). The STEM category returned in November 2026 after a long pause, but with a shorter occupation list that no longer includes software developers or data scientists." },
      { n: "Provincial Nominee Programs (PNP)", d: "Provinces such as British Columbia and Ontario run streams that can favour tech workers." },
      { n: "Global Talent Stream", d: "Fast-tracked employer work permits for some in-demand tech roles." }
    ],
    boards: ["Job Bank (government)", "LinkedIn", "Indeed"],
    tips: ["French skills earn extra points and have their own Express Entry draws.", "Canadian work experience boosts your score a lot.", "Waterloo and Ottawa have strong co-op and graduate pipelines."],
    official: { n: "Immigration, Refugees and Citizenship Canada", u: "https://www.canada.ca/en/immigration-refugees-citizenship.html" }
  },
  {
    id: "uk", name: "United Kingdom", flag: "🇬🇧",
    hubs: ["London", "Manchester", "Cambridge", "Edinburgh", "Bristol"],
    demand: "Europe's biggest tech hub, strong in fintech, AI and cyber. Higher visa salary thresholds have made junior sponsorship harder.",
    routes: [
      { n: "Skilled Worker visa", d: "Needs a licensed sponsor. The general salary threshold is £41,700 (or the occupation's going rate if higher), with a lower £33,400 rate for new entrants." },
      { n: "Graduate visa", d: "Lets graduates of UK universities work without a sponsor for a period after study." },
      { n: "Global Talent visa", d: "No salary threshold, but needs endorsement. Realistic for experienced, high-profile people rather than juniors." }
    ],
    boards: ["LinkedIn", "Indeed", "Reed", "CWJobs"],
    tips: ["Check the government's register of licensed sponsors before applying.", "Many startups can't meet the salary threshold for juniors, so larger firms are more likely to sponsor.", "Fintech in London is a big employer of developers and data people."],
    official: { n: "GOV.UK work visas", u: "https://www.gov.uk/browse/visas-immigration/work-visas" }
  },
  {
    id: "de", name: "Germany", flag: "🇩🇪",
    hubs: ["Berlin", "Munich", "Hamburg", "Frankfurt", "Cologne"],
    demand: "Big shortage of IT specialists, with routes built for non-EU tech workers, including some that don't need a degree.",
    routes: [
      { n: "EU Blue Card", d: "Needs a job offer. The regular minimum salary is €50,700 in 2026, lower for shortage roles and recent graduates. IT specialists can qualify without a degree with 3 years of comparable experience." },
      { n: "Opportunity Card (Chancenkarte)", d: "Points-based job-seeker permit: stay up to 12 months to look for work, with part-time work allowed." },
      { n: "Skilled worker visa", d: "For people with recognised vocational or academic qualifications who don't meet Blue Card conditions." }
    ],
    boards: ["StepStone", "LinkedIn", "XING", "Make it in Germany job board"],
    tips: ["Many Berlin startups work in English, but German opens far more jobs.", "Get your qualifications checked for recognition early.", "Salaries are lower than the US, but healthcare and worker protections are strong."],
    official: { n: "Make it in Germany", u: "https://www.make-it-in-germany.com" }
  },
  {
    id: "nl", name: "Netherlands", flag: "🇳🇱",
    hubs: ["Amsterdam", "Eindhoven", "Rotterdam", "Utrecht", "The Hague"],
    demand: "English-friendly tech scene, strong in fintech, e-commerce and semiconductors (Eindhoven).",
    routes: [
      { n: "Highly Skilled Migrant permit", d: "Employer must be an IND recognised sponsor and pay above a salary threshold that's updated each year." },
      { n: "EU Blue Card", d: "Alternative route for degree holders with a qualifying job offer." },
      { n: "Orientation year (zoekjaar)", d: "Job-search year for recent graduates of Dutch or top-ranked foreign universities." }
    ],
    boards: ["LinkedIn", "Indeed", "IND register of recognised sponsors"],
    tips: ["Housing in Amsterdam is expensive and scarce; plan early.", "English is widely used at work in tech.", "Check whether a company is a recognised sponsor before applying."],
    official: { n: "IND (Immigration and Naturalisation Service)", u: "https://ind.nl/en" }
  },
  {
    id: "ie", name: "Ireland", flag: "🇮🇪",
    hubs: ["Dublin", "Cork", "Galway", "Limerick"],
    demand: "European headquarters for many big tech companies, with lots of English-speaking roles.",
    routes: [
      { n: "Critical Skills Employment Permit", d: "For occupations on Ireland's critical skills list, which has included many ICT roles. Can lead faster to longer-term residence." },
      { n: "General Employment Permit", d: "For other eligible roles that meet salary and labour market rules." },
      { n: "Stamp 1G (graduates)", d: "Lets graduates of Irish universities stay and work for a period after study." }
    ],
    boards: ["IrishJobs", "LinkedIn", "Indeed"],
    tips: ["Dublin housing is very expensive.", "Customer support and operations roles at big tech can be a way in."],
    official: { n: "Department of Enterprise: employment permits", u: "https://enterprise.gov.ie/en/what-we-do/workplace-and-skills/employment-permits/" }
  },
  {
    id: "sg", name: "Singapore", flag: "🇸🇬",
    hubs: ["Singapore"],
    demand: "Asia's finance and tech hub, with regional headquarters for many global firms.",
    routes: [
      { n: "Employment Pass", d: "For professionals. Assessed with a points framework (COMPASS) plus a qualifying salary." },
      { n: "Tech.Pass", d: "For established tech founders, leaders and experts." },
      { n: "S Pass", d: "For mid-skilled workers, with quotas per employer." }
    ],
    boards: ["MyCareersFuture (government)", "LinkedIn", "JobStreet"],
    tips: ["Experience with fintech and regional (APAC) work is valued.", "Low income tax, but high housing costs."],
    official: { n: "Ministry of Manpower", u: "https://www.mom.gov.sg" }
  },
  {
    id: "ae", name: "United Arab Emirates", flag: "🇦🇪",
    hubs: ["Dubai", "Abu Dhabi"],
    demand: "Fast-growing tech, fintech and AI investment, with no personal income tax.",
    routes: [
      { n: "Employer-sponsored work visa", d: "The usual route: your employer arranges the visa and work permit." },
      { n: "Golden Visa", d: "Long-term residence for skilled professionals and specialists who meet the criteria." },
      { n: "Green Visa", d: "Self-sponsored residence for some skilled employees and freelancers." }
    ],
    boards: ["Bayt", "LinkedIn", "NaukriGulf"],
    tips: ["Packages often include housing or allowances; compare total pay.", "Many teams are multinational and work in English."],
    official: { n: "UAE government portal", u: "https://u.ae" }
  },
  {
    id: "jp", name: "Japan", flag: "🇯🇵",
    hubs: ["Tokyo", "Osaka", "Fukuoka"],
    demand: "Ongoing shortage of software engineers, and a growing number of English-first companies.",
    routes: [
      { n: "Engineer / Specialist in Humanities / International Services", d: "The standard employer-sponsored work visa for tech roles." },
      { n: "Highly Skilled Professional visa", d: "Points-based, with faster permanent residence and family benefits." },
      { n: "J-Skip / J-Find", d: "Special routes for very high earners and recent graduates of top universities." }
    ],
    boards: ["TokyoDev", "Japan Dev", "LinkedIn"],
    tips: ["Japanese language skills open many more jobs, even in tech.", "Salaries are lower than the US but cost of living outside Tokyo is reasonable."],
    official: { n: "Immigration Services Agency of Japan", u: "https://www.isa.go.jp/en/" }
  },
  {
    id: "nz", name: "New Zealand", flag: "🇳🇿",
    hubs: ["Auckland", "Wellington", "Christchurch"],
    demand: "Smaller market with demand for experienced developers, cloud and security people.",
    routes: [
      { n: "Accredited Employer Work Visa (AEWV)", d: "Main employer-sponsored work visa; the employer must be accredited." },
      { n: "Skilled Migrant Category", d: "Points-based residence visa based on skills, qualifications and income." },
      { n: "Green List", d: "Some tech roles may qualify for a faster path to residence. Check the current list." }
    ],
    boards: ["SEEK NZ", "Trade Me Jobs", "LinkedIn"],
    tips: ["Wellington has many government tech roles; Auckland has the most private sector jobs.", "Experience counts heavily, so junior roles are limited."],
    official: { n: "Immigration New Zealand", u: "https://www.immigration.govt.nz" }
  },
  {
    id: "in", name: "India", flag: "🇮🇳",
    hubs: ["Bengaluru", "Hyderabad", "Pune", "Chennai", "Delhi NCR"],
    demand: "Huge market for software, data and AI talent, boosted by global capability centres (GCCs) of foreign companies.",
    routes: [
      { n: "No visa needed for citizens", d: "Foreign nationals generally need an Employment Visa sponsored by an employer." },
      { n: "Campus and off-campus hiring", d: "Big companies hire through campus placements, hiring drives and coding tests." },
      { n: "Global capability centres", d: "International firms' Indian offices often pay above average and offer global exposure." }
    ],
    boards: ["Naukri", "LinkedIn", "Instahyre", "Wellfound"],
    tips: ["Coding tests on data structures and algorithms are very common.", "Internships during study make a big difference."],
    official: { n: "National Career Service", u: "https://www.ncs.gov.in" }
  },
  {
    id: "remote", name: "Remote (anywhere)", flag: "🌍",
    hubs: ["Work from wherever you live"],
    demand: "Remote roles are fewer than in 2021 and very competitive, but still common in startups, open source and contracting.",
    routes: [
      { n: "Contractor or freelancer", d: "Work for overseas clients from your home country. You handle your own tax and invoices." },
      { n: "Employer of Record (EOR)", d: "Some companies hire you as an employee in your country through services like Deel or Remote." },
      { n: "Digital nomad visas", d: "Several countries offer visas for remote workers who earn above a set income." }
    ],
    boards: ["We Work Remotely", "Remote OK", "Remotive", "LinkedIn (remote filter)"],
    tips: ["Clear written communication matters more than ever.", "Check time zone overlap before applying.", "Freelancing (like Upwork or local clients) can build experience while you job hunt."],
    official: { n: "Your country's tax office (for contractor income)", u: "" }
  },
  {
    id: "other", name: "My country / not listed", flag: "🏳️",
    hubs: ["Your nearest city with tech companies"],
    demand: "Every country has tech jobs in banking, government, telecoms and IT services, even where there is no big startup scene.",
    routes: [
      { n: "Local employers first", d: "Banks, telcos, government, universities and IT outsourcing firms hire steadily." },
      { n: "Remote and freelance", d: "Build experience with overseas clients while staying at home." },
      { n: "Move later", d: "2–3 years of experience makes visas in other countries much easier." }
    ],
    boards: ["LinkedIn", "Your government's job portal", "Local tech meetups and communities"],
    tips: ["Join local developer communities and meetups.", "A strong GitHub and LinkedIn make you visible to remote employers."],
    official: { n: "", u: "" }
  }
];
