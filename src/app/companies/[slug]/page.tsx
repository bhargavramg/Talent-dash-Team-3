import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  companies,
  getCompanyBySlug,
  getSalariesByCompany,
  getReviewsByCompany,
  getInterviewsByCompany,
  formatSalary,
} from "@/lib/data";

/* ── Static params for all company slugs ──────────────── */
export function generateStaticParams() {
  return companies.map((c) => ({ slug: c.slug }));
}

/* ── Dynamic metadata per company ─────────────────────── */
type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const company = getCompanyBySlug(slug);
  if (!company) return { title: "Company Not Found" };
  return {
    title: `${company.name} — Salaries, Reviews & Interviews`,
    description: `Explore ${company.name} salaries, read ${company.reviewCount.toLocaleString()} reviews, and prepare for interviews. ${company.description}`,
    openGraph: {
      title: `${company.name} on TalentDash`,
      description: company.description,
    },
  };
}

/* ── Page component ───────────────────────────────────── */
export default async function CompanyProfilePage({ params }: PageProps) {
  const { slug } = await params;
  const company = getCompanyBySlug(slug);
  if (!company) notFound();

  const companySalaries = getSalariesByCompany(slug);
  const companyReviews = getReviewsByCompany(slug);
  const companyInterviews = getInterviewsByCompany(slug);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* ── Company Header ───────────────────────────── */}
      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
        <div
          className="flex h-20 w-20 items-center justify-center rounded-2xl text-3xl font-bold text-white"
          style={{ background: company.color }}
        >
          {company.name.charAt(0)}
        </div>
        <div>
          <h1 className="text-3xl font-bold">{company.name}</h1>
          <p className="mt-1 text-muted-foreground">{company.industry} · {company.hq}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Badge>{company.employees} employees</Badge>
            <Badge variant="secondary">Founded {company.founded}</Badge>
            <Badge variant="secondary" className="flex items-center gap-1">
              <svg className="h-3.5 w-3.5 text-amber" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              {company.rating} ({company.reviewCount.toLocaleString()} reviews)
            </Badge>
          </div>
        </div>
      </div>

      <p className="mt-6 max-w-3xl text-muted-foreground leading-relaxed">{company.description}</p>

      {/* ── Quick Stats ──────────────────────────────── */}
      <div className="mt-8 grid grid-cols-3 gap-4">
        {[
          { label: "Salaries", value: company.salaryCount.toLocaleString() },
          { label: "Reviews", value: company.reviewCount.toLocaleString() },
          { label: "Interviews", value: company.interviewCount.toLocaleString() },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-5 text-center">
              <div className="text-2xl font-bold">{s.value}</div>
              <div className="text-sm text-muted-foreground">{s.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Separator className="my-10" />

      {/* ── Salary Data ──────────────────────────────── */}
      <section>
        <h2 className="mb-6 text-2xl font-bold">Salary Data</h2>
        {companySalaries.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {companySalaries.map((s, i) => (
              <Card key={i} className="transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold">{s.role}</p>
                      <p className="text-sm text-muted-foreground">{s.level} · {s.experience}</p>
                    </div>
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
        ) : (
          <p className="text-muted-foreground">No salary data available yet.</p>
        )}
      </section>

      <Separator className="my-10" />

      {/* ── Reviews ──────────────────────────────────── */}
      <section>
        <h2 className="mb-6 text-2xl font-bold">Employee Reviews</h2>
        {companyReviews.length > 0 ? (
          <div className="space-y-4">
            {companyReviews.map((r, i) => (
              <Card key={i} className="transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">{r.title}</CardTitle>
                    <div className="flex items-center gap-1 text-sm font-semibold">
                      {r.rating}
                      <svg className="h-4 w-4 text-amber" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">{r.role} · {r.date}</p>
                </CardHeader>
                <CardContent className="pt-2">
                  <p className="text-sm"><span className="font-medium text-emerald">Pros:</span> {r.pros}</p>
                  <p className="mt-1 text-sm"><span className="font-medium text-destructive">Cons:</span> {r.cons}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No reviews available yet.</p>
        )}
      </section>

      <Separator className="my-10" />

      {/* ── Interviews ───────────────────────────────── */}
      <section>
        <h2 className="mb-6 text-2xl font-bold">Interview Experiences</h2>
        {companyInterviews.length > 0 ? (
          <div className="space-y-4">
            {companyInterviews.map((interview, i) => (
              <Card key={i} className="transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold">{interview.role}</p>
                      <p className="text-xs text-muted-foreground">{interview.date}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={interview.difficulty === "Hard" ? "destructive" : "secondary"}>
                        {interview.difficulty}
                      </Badge>
                      <Badge variant={interview.outcome === "Accepted" ? "default" : "secondary"}>
                        {interview.outcome}
                      </Badge>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">{interview.experience}</p>
                  <div className="mt-3">
                    <p className="text-xs font-medium">Sample Questions:</p>
                    <ul className="mt-1 space-y-1">
                      {interview.questions.map((q, qi) => (
                        <li key={qi} className="text-xs text-muted-foreground">• {q}</li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">No interview experiences available yet.</p>
        )}
      </section>

      {/* ── Schema.org structured data ────────────── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: company.name,
            description: company.description,
            foundingDate: company.founded.toString(),
            address: { "@type": "PostalAddress", addressLocality: company.hq },
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: company.rating,
              reviewCount: company.reviewCount,
              bestRating: 5,
              worstRating: 1,
            },
          }),
        }}
      />
    </div>
  );
}
