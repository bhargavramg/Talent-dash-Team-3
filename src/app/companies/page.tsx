import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { companies } from "@/lib/data";

export const metadata: Metadata = {
  title: "Browse Companies",
  description:
    "Explore 270K+ companies on TalentDash. Read reviews, compare salaries, and find the best workplaces in tech, finance, and more.",
};

export default function CompaniesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Browse <span className="gradient-text">Companies</span>
        </h1>
        <p className="mt-3 text-muted-foreground">
          Discover top companies, read real reviews, and compare compensation packages.
        </p>
        <div className="mx-auto mt-6 max-w-md">
          <Input placeholder="Search companies..." className="text-center" />
        </div>
      </div>

      {/* Company Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {companies.map((company) => (
          <Link key={company.slug} href={`/companies/${company.slug}`} className="group">
            <Card className="h-full transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1">
              <CardContent className="p-5">
                {/* Company avatar & name */}
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl text-lg font-bold text-white"
                    style={{ background: company.color }}
                  >
                    {company.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <h2 className="truncate font-semibold group-hover:text-primary transition-colors">
                      {company.name}
                    </h2>
                    <p className="text-xs text-muted-foreground">{company.industry}</p>
                  </div>
                </div>

                {/* Rating */}
                <div className="mt-4 flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <svg className="h-4 w-4 text-amber" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-sm font-semibold">{company.rating}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    ({company.reviewCount.toLocaleString()} reviews)
                  </span>
                </div>

                {/* Quick stats */}
                <div className="mt-3 flex flex-wrap gap-2">
                  <Badge variant="secondary" className="text-xs">
                    {company.salaryCount.toLocaleString()} salaries
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    {company.interviewCount.toLocaleString()} interviews
                  </Badge>
                </div>

                {/* Location */}
                <p className="mt-3 text-xs text-muted-foreground">{company.hq}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
