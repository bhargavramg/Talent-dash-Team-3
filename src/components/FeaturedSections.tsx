import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { companies, salaries, reviews, formatSalary } from "@/lib/data";

/* ── Icon helpers (inline SVGs to avoid dependency) ──────── */
const icons = {
  salary: (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
  ),
  review: (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" /></svg>
  ),
  interview: (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" /></svg>
  ),
  offer: (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 14.25l3-3m0 0l3 3m-3-3v8.25M3 12a9 9 0 1118 0 9 9 0 01-18 0z" /></svg>
  ),
  community: (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" /></svg>
  ),
  tool: (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.1 5.1a2.12 2.12 0 01-3-3l5.1-5.1m0 0L3.34 8.09A1.5 1.5 0 013 7.26V4.5A1.5 1.5 0 014.5 3h2.76a1.5 1.5 0 01.83.34l4.08 4.08m0 0l4.17-4.17a2.12 2.12 0 013 3l-4.17 4.17" /></svg>
  ),
};

/* ── Section wrapper with title ──────────────────────────── */
function SectionBlock({
  title,
  subtitle,
  children,
  className = "",
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 ${className}`}>
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
        {subtitle && (
          <p className="mt-2 text-muted-foreground">{subtitle}</p>
        )}
      </div>
      {children}
    </section>
  );
}

/* ── Feature card used in "Explore by what matters" grid ── */
function FeatureCard({
  icon,
  title,
  description,
  href,
  color,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  href: string;
  color: string;
}) {
  return (
    <Link href={href} className="group">
      <Card className="h-full transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1">
        <CardContent className="p-6">
          <div
            className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl text-white"
            style={{ background: color }}
          >
            {icon}
          </div>
          <h3 className="font-semibold">{title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        </CardContent>
      </Card>
    </Link>
  );
}

/* ══════════════════════════════════════════════════════════
   MAIN EXPORT — All homepage featured sections
   ══════════════════════════════════════════════════════════ */
export default function FeaturedSections() {
  const topCompanies = companies.slice(0, 8);
  const topSalaries = salaries.filter((s) => s.totalComp >= 300000).slice(0, 6);
  const recentReviews = reviews.slice(0, 4);

  return (
    <>
      {/* ── Compensation Intelligence ────────────────────── */}
      <SectionBlock
        title="Compensation Intelligence"
        subtitle="Real salary data from verified professionals. No guesswork."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topSalaries.map((s, i) => (
            <Card key={i} className="group transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold">{s.role}</p>
                    <p className="text-sm text-muted-foreground">{s.company} · {s.level}</p>
                  </div>
                  <Badge variant="secondary" className="text-xs">{s.experience}</Badge>
                </div>
                <div className="mt-4 flex items-baseline gap-3">
                  <div>
                    <div className="text-xs text-muted-foreground">Base</div>
                    <div className="text-lg font-bold">{formatSalary(s.baseSalary)}</div>
                  </div>
                  <div className="h-8 w-px bg-border" />
                  <div>
                    <div className="text-xs text-muted-foreground">Total Comp</div>
                    <div className="text-lg font-bold text-primary">{formatSalary(s.totalComp)}</div>
                  </div>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">{s.location}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Button asChild variant="outline">
            <Link href="/salaries">View All Salary Data →</Link>
          </Button>
        </div>
      </SectionBlock>

      {/* ── Company Reviews & Culture ────────────────────── */}
      <SectionBlock
        title="Company Reviews & Culture"
        subtitle="Honest reviews from employees who've been there."
        className="bg-muted/30"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {recentReviews.map((r, i) => (
            <Card key={i} className="transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-lg text-sm font-bold text-white"
                      style={{ background: companies.find((c) => c.slug === r.companySlug)?.color || "#666" }}
                    >
                      {r.company.charAt(0)}
                    </div>
                    <div>
                      <CardTitle className="text-base">{r.title}</CardTitle>
                      <p className="text-xs text-muted-foreground">{r.company} · {r.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-sm font-semibold">{r.rating}</span>
                    <svg className="h-4 w-4 text-amber" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-2">
                <div className="space-y-2 text-sm">
                  <p><span className="font-medium text-emerald">Pros:</span> {r.pros}</p>
                  <p><span className="font-medium text-destructive">Cons:</span> {r.cons}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Button asChild variant="outline">
            <Link href="/reviews">Read All Reviews →</Link>
          </Button>
        </div>
      </SectionBlock>

      {/* ── Interview Experiences ─────────────────────────── */}
      <SectionBlock
        title="Interview Experiences"
        subtitle="Know exactly what to expect before your next interview."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { company: "Google", role: "SWE L4", difficulty: "Hard", color: "#4285F4" },
            { company: "Amazon", role: "SDE II", difficulty: "Medium", color: "#FF9900" },
            { company: "Meta", role: "SWE E4", difficulty: "Hard", color: "#0668E1" },
          ].map((item) => (
            <Card key={item.company} className="transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
              <CardContent className="p-5">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-lg text-sm font-bold text-white"
                    style={{ background: item.color }}
                  >
                    {item.company.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold">{item.company}</p>
                    <p className="text-sm text-muted-foreground">{item.role}</p>
                  </div>
                </div>
                <div className="mt-3">
                  <Badge variant={item.difficulty === "Hard" ? "destructive" : "secondary"}>
                    {item.difficulty}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Button asChild variant="outline">
            <Link href="/interviews">Browse All Interviews →</Link>
          </Button>
        </div>
      </SectionBlock>

      {/* ── Explore by what matters to you ────────────────── */}
      <SectionBlock
        title="Explore by what matters to you"
        subtitle="Everything you need for your career, in one place."
        className="bg-muted/30"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <FeatureCard icon={icons.salary} title="Salaries" description="Compare compensation across companies, roles, and levels." href="/salaries" color="#3b82f6" />
          <FeatureCard icon={icons.review} title="Reviews" description="Read honest reviews about culture, management, and WLB." href="/reviews" color="#10b981" />
          <FeatureCard icon={icons.interview} title="Interviews" description="Prepare with real interview questions and experiences." href="/interviews" color="#8b5cf6" />
          <FeatureCard icon={icons.offer} title="Offers" description="Compare and negotiate your job offers with confidence." href="#" color="#f59e0b" />
          <FeatureCard icon={icons.community} title="Community" description="Join discussions with professionals across industries." href="#" color="#ec4899" />
          <FeatureCard icon={icons.tool} title="Tools" description="Salary calculator, resume analyzer, and more." href="#" color="#06b6d4" />
        </div>
      </SectionBlock>

      {/* ── Top Paying Companies ──────────────────────────── */}
      <SectionBlock
        title="Top Paying Companies"
        subtitle="Where the highest total compensation packages are."
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {topCompanies.map((company) => (
            <Link key={company.slug} href={`/companies/${company.slug}`} className="group">
              <Card className="transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-lg text-sm font-bold text-white"
                      style={{ background: company.color }}
                    >
                      {company.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-semibold">{company.name}</p>
                      <p className="text-xs text-muted-foreground">{company.industry}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1">
                      <svg className="h-3.5 w-3.5 text-amber" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      {company.rating}
                    </span>
                    <span className="text-xs text-muted-foreground">{company.reviewCount.toLocaleString()} reviews</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Button asChild variant="outline">
            <Link href="/companies">View All Companies →</Link>
          </Button>
        </div>
      </SectionBlock>

      {/* ── Workplace Index Teaser ────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-emerald/10 p-8 sm:p-12">
          <div className="mx-auto max-w-2xl text-center">
            <Badge variant="secondary" className="mb-4">Coming Soon</Badge>
            <h2 className="text-2xl font-bold sm:text-3xl">Workplace Index</h2>
            <p className="mt-3 text-muted-foreground">
              Our proprietary ranking system that scores companies on compensation, culture, growth, and work-life balance. Data-driven, transparent, and updated monthly.
            </p>
            <Button className="mt-6" disabled>
              Notify Me When It Launches
            </Button>
          </div>
        </div>
      </section>

      {/* ── Tools Section ─────────────────────────────────── */}
      <SectionBlock
        title="Career Tools"
        subtitle="Powerful tools to accelerate your career growth."
        className="bg-muted/30"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { name: "Salary Calculator", desc: "Estimate your market value based on role, experience, and location.", icon: "💰" },
            { name: "Offer Comparator", desc: "Compare multiple job offers side-by-side with total comp breakdowns.", icon: "⚖️" },
            { name: "Resume Analyzer", desc: "AI-powered resume review with actionable improvement suggestions.", icon: "📄" },
            { name: "Interview Prep", desc: "Practice with real questions from top companies.", icon: "🎯" },
          ].map((tool) => (
            <Card key={tool.name} className="transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1">
              <CardContent className="p-5 text-center">
                <div className="mx-auto mb-3 text-3xl">{tool.icon}</div>
                <h3 className="font-semibold">{tool.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{tool.desc}</p>
                <Button variant="ghost" size="sm" className="mt-3 text-primary">
                  Try Now →
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </SectionBlock>
    </>
  );
}
