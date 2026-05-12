"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const searchTabs = ["Salaries", "Reviews", "Interviews", "Forum"] as const;

export default function SearchBar() {
  const [activeTab, setActiveTab] = useState<string>("Salaries");

  return (
    <section className="relative z-10 -mt-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-2xl border bg-card p-4 shadow-xl shadow-primary/5 sm:p-6">
          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-4 grid w-full grid-cols-4">
              {searchTabs.map((tab) => (
                <TabsTrigger key={tab} value={tab} className="text-xs sm:text-sm">
                  {tab}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          {/* Search inputs */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <Input
              placeholder={
                activeTab === "Forum"
                  ? "Search discussions..."
                  : "Job title or company"
              }
              className="flex-1"
            />
            <Input placeholder="Location" className="sm:w-40" />
            <Input placeholder="Experience" className="sm:w-32" />
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 sm:px-8">
              <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              Search
            </Button>
          </div>

          {/* Popular searches */}
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span>Popular:</span>
            {["Software Engineer at Google", "Product Manager", "Data Scientist", "Meta SWE"].map(
              (term) => (
                <button
                  key={term}
                  className="rounded-full border px-2.5 py-0.5 transition-colors hover:bg-accent hover:text-foreground"
                >
                  {term}
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
