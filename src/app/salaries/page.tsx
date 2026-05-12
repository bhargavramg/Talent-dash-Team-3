import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { salaries, companies, formatSalary } from "@/lib/data";

export const metadata: Metadata = {
  title: "Salary Insights",
  description:
    "Browse 12.8M+ salary data points across top companies. Compare compensation by role, level, and location.",
};

export default function SalariesPage() {
  // Group salaries by company
  const companyGroups = companies.slice(0, 8).map((company) => ({
    company,
    salaryData: salaries.filter((s) => s.companySlug === company.slug),
  })).filter((g) => g.salaryData.length > 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Salary <span className="gradient-text">Insights</span>
        </h1>
        <p className="mt-3 text-muted-foreground">
          Real compensation data from verified professionals. No guesswork, no estimates.
        </p>
      </div>

      {/* Salary highlights */}
      <div className="mb-12 grid gap-4 sm:grid-cols-3">
        {[
          { label: "Avg. SWE Total Comp (L5)", value: "$480k", sub: "Google" },
          { label: "Highest Reported TC", value: "$550k", sub: "Meta E5" },
          { label: "Avg. Entry Level TC", value: "$195k", sub: "FAANG Average" },
        ].map((h) => (
          <Card key={h.label} className="bg-gradient-to-br from-primary/5 to-transparent">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-primary">{h.value}</div>
              <div className="mt-1 text-sm font-medium">{h.label}</div>
              <div className="text-xs text-muted-foreground">{h.sub}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Salary tables by company */}
      {companyGroups.map(({ company, salaryData }) => (
        <section key={company.slug} className="mb-10">
          <div className="mb-4 flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-lg text-sm font-bold text-white"
              style={{ background: company.color }}
            >
              {company.name.charAt(0)}
            </div>
            <div>
              <Link href={`/companies/${company.slug}`} className="font-semibold hover:text-primary transition-colors">
                {company.name}
              </Link>
              <p className="text-xs text-muted-foreground">{company.industry}</p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Role</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Level</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Experience</th>
                  <th className="px-4 py-3 text-right font-medium text-muted-foreground">Base</th>
                  <th className="px-4 py-3 text-right font-medium text-muted-foreground">Total Comp</th>
                  <th className="px-4 py-3 text-left font-medium text-muted-foreground">Location</th>
                </tr>
              </thead>
              <tbody>
                {salaryData.map((s, i) => (
                  <tr key={i} className="border-b last:border-0 transition-colors hover:bg-muted/30">
                    <td className="px-4 py-3 font-medium">{s.role}</td>
                    <td className="px-4 py-3">
                      <Badge variant="secondary" className="text-xs">{s.level}</Badge>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{s.experience}</td>
                    <td className="px-4 py-3 text-right font-medium">{formatSalary(s.baseSalary)}</td>
                    <td className="px-4 py-3 text-right font-bold text-primary">{formatSalary(s.totalComp)}</td>
                    <td className="px-4 py-3 text-muted-foreground">{s.location}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </div>
  );
}
