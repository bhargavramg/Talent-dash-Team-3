import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { reviews, companies } from "@/lib/data";

export const metadata: Metadata = {
  title: "Company Reviews",
  description:
    "Read 4.8M+ honest employee reviews across top companies. Discover workplace culture, management, and work-life balance.",
};

export default function ReviewsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Company <span className="gradient-text">Reviews</span>
        </h1>
        <p className="mt-3 text-muted-foreground">
          Honest reviews from employees who have been there. Make informed career decisions.
        </p>
      </div>

      {/* Reviews */}
      <div className="grid gap-6 sm:grid-cols-2">
        {reviews.map((review, i) => {
          const company = companies.find((c) => c.slug === review.companySlug);
          return (
            <Card key={i} className="transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-lg text-sm font-bold text-white"
                      style={{ background: company?.color || "#666" }}
                    >
                      {review.company.charAt(0)}
                    </div>
                    <div>
                      <Link
                        href={`/companies/${review.companySlug}`}
                        className="font-semibold hover:text-primary transition-colors"
                      >
                        {review.company}
                      </Link>
                      <p className="text-xs text-muted-foreground">{review.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, si) => (
                      <svg
                        key={si}
                        className={`h-4 w-4 ${si < review.rating ? "text-amber" : "text-muted"}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-2">
                <CardTitle className="mb-3 text-base">&ldquo;{review.title}&rdquo;</CardTitle>
                <div className="space-y-2 text-sm">
                  <p>
                    <span className="font-medium text-emerald">Pros:</span>{" "}
                    {review.pros}
                  </p>
                  <p>
                    <span className="font-medium text-destructive">Cons:</span>{" "}
                    {review.cons}
                  </p>
                </div>
                <p className="mt-3 text-xs text-muted-foreground">{review.date}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
