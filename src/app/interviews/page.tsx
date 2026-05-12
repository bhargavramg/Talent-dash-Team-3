import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { interviews, companies } from "@/lib/data";

export const metadata: Metadata = {
  title: "Interview Experiences",
  description:
    "Read 950K+ real interview experiences. Know exactly what to expect at Google, Amazon, Meta, and more.",
};

export default function InterviewsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Interview <span className="gradient-text">Experiences</span>
        </h1>
        <p className="mt-3 text-muted-foreground">
          Prepare for your next interview with real questions and experiences from top companies.
        </p>
      </div>

      {/* Difficulty stats */}
      <div className="mb-10 grid grid-cols-3 gap-4">
        {[
          { label: "Easy", count: interviews.filter((i) => i.difficulty === "Easy").length, color: "bg-emerald/10 text-emerald" },
          { label: "Medium", count: interviews.filter((i) => i.difficulty === "Medium").length, color: "bg-amber/10 text-amber" },
          { label: "Hard", count: interviews.filter((i) => i.difficulty === "Hard").length, color: "bg-destructive/10 text-destructive" },
        ].map((d) => (
          <Card key={d.label}>
            <CardContent className="p-5 text-center">
              <div className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${d.color}`}>
                {d.label}
              </div>
              <div className="mt-2 text-2xl font-bold">{d.count}</div>
              <div className="text-xs text-muted-foreground">experiences</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Interview list */}
      <div className="space-y-4">
        {interviews.map((interview, i) => {
          const company = companies.find((c) => c.slug === interview.companySlug);
          return (
            <Card key={i} className="transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
              <CardContent className="p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-3">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-xl text-lg font-bold text-white"
                      style={{ background: company?.color || "#666" }}
                    >
                      {interview.company.charAt(0)}
                    </div>
                    <div>
                      <Link
                        href={`/companies/${interview.companySlug}`}
                        className="font-semibold hover:text-primary transition-colors"
                      >
                        {interview.company}
                      </Link>
                      <p className="text-sm text-muted-foreground">{interview.role}</p>
                      <p className="text-xs text-muted-foreground">{interview.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={
                        interview.difficulty === "Hard"
                          ? "destructive"
                          : interview.difficulty === "Medium"
                          ? "secondary"
                          : "default"
                      }
                    >
                      {interview.difficulty}
                    </Badge>
                    <Badge
                      variant={interview.outcome === "Accepted" ? "default" : "secondary"}
                      className={interview.outcome === "Accepted" ? "bg-emerald text-white" : ""}
                    >
                      {interview.outcome}
                    </Badge>
                  </div>
                </div>

                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                  {interview.experience}
                </p>

                <div className="mt-4 rounded-lg bg-muted/50 p-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Interview Questions
                  </p>
                  <ul className="space-y-1.5">
                    {interview.questions.map((q, qi) => (
                      <li key={qi} className="flex items-start gap-2 text-sm">
                        <span className="mt-0.5 text-primary">▸</span>
                        {q}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
