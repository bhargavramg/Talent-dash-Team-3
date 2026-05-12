// ============================================================
// TalentDash — Static Mock Data Layer
// Single source of truth for all static generation.
// Replace with Prisma/Neon queries when ready for production.
// ============================================================

export interface Company {
  slug: string;
  name: string;
  industry: string;
  hq: string;
  employees: string;
  rating: number;
  reviewCount: number;
  salaryCount: number;
  interviewCount: number;
  description: string;
  color: string;          // brand accent for avatar
  founded: number;
}

export interface SalaryEntry {
  companySlug: string;
  company: string;
  role: string;
  level: string;
  baseSalary: number;
  totalComp: number;
  experience: string;
  location: string;
}

export interface ReviewEntry {
  companySlug: string;
  company: string;
  title: string;
  role: string;
  rating: number;
  pros: string;
  cons: string;
  date: string;
}

export interface InterviewEntry {
  companySlug: string;
  company: string;
  role: string;
  difficulty: "Easy" | "Medium" | "Hard";
  outcome: "Accepted" | "Rejected" | "No Offer";
  experience: string;
  questions: string[];
  date: string;
}

// ── Companies ────────────────────────────────────────────────
export const companies: Company[] = [
  { slug: "google", name: "Google", industry: "Technology", hq: "Mountain View, CA", employees: "180,000+", rating: 4.5, reviewCount: 48200, salaryCount: 92300, interviewCount: 31200, description: "A multinational technology company specializing in search, cloud computing, and AI.", color: "#4285F4", founded: 1998 },
  { slug: "microsoft", name: "Microsoft", industry: "Technology", hq: "Redmond, WA", employees: "220,000+", rating: 4.3, reviewCount: 52100, salaryCount: 87400, interviewCount: 28900, description: "Global leader in software, cloud services, and enterprise solutions.", color: "#00A4EF", founded: 1975 },
  { slug: "amazon", name: "Amazon", industry: "E-Commerce / Cloud", hq: "Seattle, WA", employees: "1,500,000+", rating: 3.8, reviewCount: 98400, salaryCount: 124000, interviewCount: 45600, description: "The world's largest e-commerce and cloud infrastructure company.", color: "#FF9900", founded: 1994 },
  { slug: "apple", name: "Apple", industry: "Technology / Consumer Electronics", hq: "Cupertino, CA", employees: "160,000+", rating: 4.2, reviewCount: 31200, salaryCount: 54300, interviewCount: 18700, description: "Designs and manufactures consumer electronics, software, and services.", color: "#A2AAAD", founded: 1976 },
  { slug: "meta", name: "Meta", industry: "Social Media / Technology", hq: "Menlo Park, CA", employees: "67,000+", rating: 4.1, reviewCount: 24800, salaryCount: 41200, interviewCount: 15300, description: "Social technology company building the metaverse and social platforms.", color: "#0668E1", founded: 2004 },
  { slug: "netflix", name: "Netflix", industry: "Entertainment / Streaming", hq: "Los Gatos, CA", employees: "13,000+", rating: 4.0, reviewCount: 8900, salaryCount: 12400, interviewCount: 5600, description: "Leading streaming entertainment service with global reach.", color: "#E50914", founded: 1997 },
  { slug: "tesla", name: "Tesla", industry: "Automotive / Energy", hq: "Austin, TX", employees: "140,000+", rating: 3.5, reviewCount: 18700, salaryCount: 28900, interviewCount: 12400, description: "Electric vehicle and clean energy company.", color: "#CC0000", founded: 2003 },
  { slug: "nvidia", name: "NVIDIA", industry: "Semiconductors / AI", hq: "Santa Clara, CA", employees: "30,000+", rating: 4.6, reviewCount: 9800, salaryCount: 18200, interviewCount: 7800, description: "Pioneer in GPU computing and AI hardware.", color: "#76B900", founded: 1993 },
  { slug: "salesforce", name: "Salesforce", industry: "Cloud / CRM", hq: "San Francisco, CA", employees: "73,000+", rating: 4.2, reviewCount: 22100, salaryCount: 34500, interviewCount: 11200, description: "World's leading CRM platform and enterprise cloud solutions.", color: "#00A1E0", founded: 1999 },
  { slug: "adobe", name: "Adobe", industry: "Software / Creative", hq: "San Jose, CA", employees: "29,000+", rating: 4.4, reviewCount: 11200, salaryCount: 19800, interviewCount: 7200, description: "Digital media and creativity software leader.", color: "#FF0000", founded: 1982 },
  { slug: "uber", name: "Uber", industry: "Transportation / Technology", hq: "San Francisco, CA", employees: "32,000+", rating: 3.9, reviewCount: 14500, salaryCount: 21300, interviewCount: 9800, description: "Global mobility and delivery technology platform.", color: "#000000", founded: 2009 },
  { slug: "airbnb", name: "Airbnb", industry: "Travel / Hospitality", hq: "San Francisco, CA", employees: "6,900+", rating: 4.3, reviewCount: 5400, salaryCount: 8200, interviewCount: 3900, description: "Online marketplace for lodging and travel experiences.", color: "#FF5A5F", founded: 2008 },
  { slug: "stripe", name: "Stripe", industry: "Fintech / Payments", hq: "San Francisco, CA", employees: "8,000+", rating: 4.5, reviewCount: 4200, salaryCount: 6800, interviewCount: 3200, description: "Financial infrastructure platform for the internet economy.", color: "#635BFF", founded: 2010 },
  { slug: "spotify", name: "Spotify", industry: "Music / Streaming", hq: "Stockholm, Sweden", employees: "9,000+", rating: 4.1, reviewCount: 5600, salaryCount: 7900, interviewCount: 3400, description: "Leading audio streaming and media services provider.", color: "#1DB954", founded: 2006 },
  { slug: "oracle", name: "Oracle", industry: "Enterprise Software", hq: "Austin, TX", employees: "143,000+", rating: 3.7, reviewCount: 28900, salaryCount: 42100, interviewCount: 15600, description: "Enterprise software and cloud computing company.", color: "#F80000", founded: 1977 },
  { slug: "goldman-sachs", name: "Goldman Sachs", industry: "Investment Banking", hq: "New York, NY", employees: "45,000+", rating: 3.9, reviewCount: 18200, salaryCount: 31400, interviewCount: 12800, description: "Leading global investment banking and financial services firm.", color: "#7399C6", founded: 1869 },
  { slug: "jpmorgan", name: "JPMorgan Chase", industry: "Banking / Finance", hq: "New York, NY", employees: "310,000+", rating: 3.8, reviewCount: 42100, salaryCount: 58900, interviewCount: 22400, description: "Largest bank in the US by assets, offering diverse financial services.", color: "#003087", founded: 2000 },
  { slug: "deloitte", name: "Deloitte", industry: "Consulting / Professional Services", hq: "London, UK", employees: "415,000+", rating: 3.9, reviewCount: 56800, salaryCount: 72400, interviewCount: 34500, description: "Global professional services network providing consulting and advisory.", color: "#86BC25", founded: 1845 },
  { slug: "ibm", name: "IBM", industry: "Technology / Consulting", hq: "Armonk, NY", employees: "280,000+", rating: 3.8, reviewCount: 34500, salaryCount: 48200, interviewCount: 18900, description: "Multinational technology and consulting corporation.", color: "#0530AD", founded: 1911 },
  { slug: "twitter", name: "X (Twitter)", industry: "Social Media", hq: "San Francisco, CA", employees: "2,000+", rating: 3.2, reviewCount: 6800, salaryCount: 9200, interviewCount: 4500, description: "Social media platform for real-time communication.", color: "#000000", founded: 2006 },
  { slug: "databricks", name: "Databricks", industry: "Data / AI", hq: "San Francisco, CA", employees: "7,000+", rating: 4.5, reviewCount: 3200, salaryCount: 5400, interviewCount: 2800, description: "Unified analytics platform for data engineering and AI.", color: "#FF3621", founded: 2013 },
  { slug: "coinbase", name: "Coinbase", industry: "Cryptocurrency / Fintech", hq: "San Francisco, CA", employees: "4,700+", rating: 3.8, reviewCount: 2800, salaryCount: 4100, interviewCount: 1900, description: "Largest cryptocurrency exchange platform in the US.", color: "#0052FF", founded: 2012 },
];

// ── Salaries ─────────────────────────────────────────────────
export const salaries: SalaryEntry[] = [
  { companySlug: "google", company: "Google", role: "Software Engineer", level: "L3", baseSalary: 148000, totalComp: 256000, experience: "0-2 yrs", location: "Mountain View, CA" },
  { companySlug: "google", company: "Google", role: "Software Engineer", level: "L4", baseSalary: 175000, totalComp: 340000, experience: "2-5 yrs", location: "Mountain View, CA" },
  { companySlug: "google", company: "Google", role: "Software Engineer", level: "L5", baseSalary: 210000, totalComp: 480000, experience: "5-8 yrs", location: "Mountain View, CA" },
  { companySlug: "google", company: "Google", role: "Product Manager", level: "L5", baseSalary: 200000, totalComp: 420000, experience: "5-8 yrs", location: "Mountain View, CA" },
  { companySlug: "microsoft", company: "Microsoft", role: "Software Engineer", level: "59", baseSalary: 120000, totalComp: 165000, experience: "0-2 yrs", location: "Redmond, WA" },
  { companySlug: "microsoft", company: "Microsoft", role: "Software Engineer", level: "62", baseSalary: 160000, totalComp: 280000, experience: "2-5 yrs", location: "Redmond, WA" },
  { companySlug: "microsoft", company: "Microsoft", role: "Software Engineer", level: "64", baseSalary: 195000, totalComp: 420000, experience: "5-8 yrs", location: "Redmond, WA" },
  { companySlug: "amazon", company: "Amazon", role: "Software Engineer", level: "SDE I", baseSalary: 130000, totalComp: 180000, experience: "0-2 yrs", location: "Seattle, WA" },
  { companySlug: "amazon", company: "Amazon", role: "Software Engineer", level: "SDE II", baseSalary: 160000, totalComp: 290000, experience: "2-5 yrs", location: "Seattle, WA" },
  { companySlug: "amazon", company: "Amazon", role: "Software Engineer", level: "SDE III", baseSalary: 185000, totalComp: 400000, experience: "5-8 yrs", location: "Seattle, WA" },
  { companySlug: "meta", company: "Meta", role: "Software Engineer", level: "E3", baseSalary: 145000, totalComp: 230000, experience: "0-2 yrs", location: "Menlo Park, CA" },
  { companySlug: "meta", company: "Meta", role: "Software Engineer", level: "E4", baseSalary: 180000, totalComp: 370000, experience: "2-5 yrs", location: "Menlo Park, CA" },
  { companySlug: "meta", company: "Meta", role: "Software Engineer", level: "E5", baseSalary: 220000, totalComp: 550000, experience: "5-8 yrs", location: "Menlo Park, CA" },
  { companySlug: "apple", company: "Apple", role: "Software Engineer", level: "ICT2", baseSalary: 135000, totalComp: 210000, experience: "0-2 yrs", location: "Cupertino, CA" },
  { companySlug: "apple", company: "Apple", role: "Software Engineer", level: "ICT3", baseSalary: 170000, totalComp: 330000, experience: "2-5 yrs", location: "Cupertino, CA" },
  { companySlug: "nvidia", company: "NVIDIA", role: "Software Engineer", level: "Junior", baseSalary: 140000, totalComp: 220000, experience: "0-2 yrs", location: "Santa Clara, CA" },
  { companySlug: "nvidia", company: "NVIDIA", role: "Software Engineer", level: "Senior", baseSalary: 210000, totalComp: 520000, experience: "5-8 yrs", location: "Santa Clara, CA" },
  { companySlug: "netflix", company: "Netflix", role: "Software Engineer", level: "Senior", baseSalary: 350000, totalComp: 450000, experience: "5-8 yrs", location: "Los Gatos, CA" },
  { companySlug: "stripe", company: "Stripe", role: "Software Engineer", level: "L2", baseSalary: 175000, totalComp: 290000, experience: "2-5 yrs", location: "San Francisco, CA" },
  { companySlug: "stripe", company: "Stripe", role: "Software Engineer", level: "L3", baseSalary: 215000, totalComp: 480000, experience: "5-8 yrs", location: "San Francisco, CA" },
  { companySlug: "databricks", company: "Databricks", role: "Software Engineer", level: "L4", baseSalary: 190000, totalComp: 420000, experience: "2-5 yrs", location: "San Francisco, CA" },
  { companySlug: "goldman-sachs", company: "Goldman Sachs", role: "Software Engineer", level: "Analyst", baseSalary: 110000, totalComp: 145000, experience: "0-2 yrs", location: "New York, NY" },
  { companySlug: "goldman-sachs", company: "Goldman Sachs", role: "Software Engineer", level: "VP", baseSalary: 180000, totalComp: 320000, experience: "5-8 yrs", location: "New York, NY" },
  { companySlug: "uber", company: "Uber", role: "Software Engineer", level: "5a", baseSalary: 165000, totalComp: 310000, experience: "2-5 yrs", location: "San Francisco, CA" },
  { companySlug: "salesforce", company: "Salesforce", role: "Software Engineer", level: "MTS", baseSalary: 155000, totalComp: 240000, experience: "2-5 yrs", location: "San Francisco, CA" },
];

// ── Reviews ──────────────────────────────────────────────────
export const reviews: ReviewEntry[] = [
  { companySlug: "google", company: "Google", title: "Great culture, slowing innovation", role: "Software Engineer", rating: 4, pros: "Amazing perks, smart colleagues, great WLB", cons: "Bureaucracy increasing, promotion process is political", date: "2025-03-15" },
  { companySlug: "google", company: "Google", title: "Best place for early career", role: "Software Engineer", rating: 5, pros: "World-class engineering, mentorship, free food", cons: "Can feel like a cog in a machine on large teams", date: "2025-01-22" },
  { companySlug: "amazon", company: "Amazon", title: "High bar, high stress", role: "SDE II", rating: 3, pros: "Ownership culture, career growth, comp is good", cons: "PIP culture, on-call burden, WLB varies wildly", date: "2025-02-10" },
  { companySlug: "microsoft", company: "Microsoft", title: "Solid and stable", role: "Software Engineer", rating: 4, pros: "Great WLB, stock growth, good benefits", cons: "Slower pace of innovation compared to FAANG", date: "2025-04-01" },
  { companySlug: "meta", company: "Meta", title: "Move fast culture is real", role: "Software Engineer", rating: 4, pros: "High comp, engineering excellence, fast shipping", cons: "Constant reorgs, layoff anxiety", date: "2025-03-20" },
  { companySlug: "apple", company: "Apple", title: "Secretive but rewarding", role: "iOS Engineer", rating: 4, pros: "Pride in product, great RSU growth, smart peers", cons: "Extreme secrecy, siloed teams", date: "2025-01-05" },
  { companySlug: "netflix", company: "Netflix", title: "Top of market comp", role: "Senior Engineer", rating: 4, pros: "Freedom and responsibility, highest cash comp", cons: "Keeper test creates anxiety, limited RSUs", date: "2025-02-28" },
  { companySlug: "nvidia", company: "NVIDIA", title: "Riding the AI wave", role: "Software Engineer", rating: 5, pros: "Incredible stock growth, cutting-edge work, great culture", cons: "Can be intense, legacy code in some areas", date: "2025-04-10" },
  { companySlug: "tesla", company: "Tesla", title: "Intense but impactful", role: "Software Engineer", rating: 3, pros: "Mission-driven, fast pace, real-world impact", cons: "Long hours, high turnover, below-market base", date: "2025-03-05" },
  { companySlug: "stripe", company: "Stripe", title: "World-class engineering", role: "Software Engineer", rating: 5, pros: "Brilliant colleagues, writing culture, great comp", cons: "High bar can be intimidating, smaller scale", date: "2025-02-15" },
  { companySlug: "deloitte", company: "Deloitte", title: "Good for learning", role: "Consultant", rating: 3, pros: "Diverse projects, networking, brand name", cons: "Long hours during peak, comp trails tech", date: "2025-01-30" },
  { companySlug: "uber", company: "Uber", title: "Improved culture post-IPO", role: "Software Engineer", rating: 4, pros: "Interesting problems at scale, good comp", cons: "Some teams still have crunch culture", date: "2025-03-25" },
];

// ── Interviews ───────────────────────────────────────────────
export const interviews: InterviewEntry[] = [
  { companySlug: "google", company: "Google", role: "Software Engineer L4", difficulty: "Hard", outcome: "Accepted", experience: "5 rounds: 2 coding, 1 system design, 1 behavioral, 1 Googleyness. Took 6 weeks total.", questions: ["Design a URL shortener", "Merge K sorted lists", "Tell me about a time you disagreed with a teammate"], date: "2025-03-10" },
  { companySlug: "amazon", company: "Amazon", role: "SDE II", difficulty: "Medium", outcome: "Accepted", experience: "4 rounds with heavy LP focus. Virtual loop, results in 5 days.", questions: ["Design an order management system", "LRU cache implementation", "Describe a time you earned trust"], date: "2025-02-20" },
  { companySlug: "meta", company: "Meta", role: "Software Engineer E4", difficulty: "Hard", outcome: "Rejected", experience: "3 coding + 1 system design + 1 behavioral. Fast process, 3 weeks total.", questions: ["Design Facebook News Feed", "Find median of two sorted arrays", "How do you handle ambiguity?"], date: "2025-01-15" },
  { companySlug: "microsoft", company: "Microsoft", role: "Software Engineer 62", difficulty: "Medium", outcome: "Accepted", experience: "4 rounds, mix of coding and design. Very structured and professional.", questions: ["Design a parking lot system", "Two sum variations", "Describe your biggest technical challenge"], date: "2025-04-05" },
  { companySlug: "apple", company: "Apple", role: "iOS Engineer ICT3", difficulty: "Hard", outcome: "No Offer", experience: "5 rounds, very domain-specific. Deep iOS and system questions.", questions: ["Explain ARC in Swift", "Design iMessage", "Implement a concurrent download manager"], date: "2025-03-01" },
  { companySlug: "nvidia", company: "NVIDIA", role: "CUDA Engineer", difficulty: "Hard", outcome: "Accepted", experience: "4 rounds with heavy systems focus. GPU architecture knowledge required.", questions: ["Explain GPU memory hierarchy", "Optimize matrix multiplication for CUDA", "Design a distributed training system"], date: "2025-02-05" },
  { companySlug: "stripe", company: "Stripe", role: "Software Engineer L2", difficulty: "Medium", outcome: "Accepted", experience: "3 coding rounds + 1 design + 1 manager chat. Bug-squash round was unique.", questions: ["Debug a payment processing module", "Design an API rate limiter", "How do you prioritize tech debt?"], date: "2025-01-25" },
  { companySlug: "netflix", company: "Netflix", role: "Senior SWE", difficulty: "Hard", outcome: "Accepted", experience: "6 rounds over 2 days onsite. Culture fit is heavily weighted.", questions: ["Design Netflix content delivery", "Implement consistent hashing", "Tell me about a controversial decision you made"], date: "2025-03-18" },
  { companySlug: "uber", company: "Uber", role: "Software Engineer 5a", difficulty: "Medium", outcome: "Rejected", experience: "4 rounds: 2 coding, 1 system design, 1 behavioral.", questions: ["Design Uber surge pricing", "Shortest path in a weighted graph", "How do you handle conflict?"], date: "2025-04-12" },
  { companySlug: "databricks", company: "Databricks", role: "Software Engineer L4", difficulty: "Hard", outcome: "Accepted", experience: "5 rounds with strong distributed systems focus.", questions: ["Design a distributed query engine", "Implement a thread-safe LRU cache", "Explain Spark internals"], date: "2025-02-28" },
];

// ── Helper functions ─────────────────────────────────────────
export function getCompanyBySlug(slug: string): Company | undefined {
  return companies.find((c) => c.slug === slug);
}

export function getSalariesByCompany(slug: string): SalaryEntry[] {
  return salaries.filter((s) => s.companySlug === slug);
}

export function getReviewsByCompany(slug: string): ReviewEntry[] {
  return reviews.filter((r) => r.companySlug === slug);
}

export function getInterviewsByCompany(slug: string): InterviewEntry[] {
  return interviews.filter((i) => i.companySlug === slug);
}

export function getAllCompanySlugs(): string[] {
  return companies.map((c) => c.slug);
}

/** Format large numbers with K/M suffix */
export function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M+`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)}K+`;
  return n.toString();
}

/** Format salary as $XXXk */
export function formatSalary(n: number): string {
  return `$${Math.round(n / 1000)}k`;
}
