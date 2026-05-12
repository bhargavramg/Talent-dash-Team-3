import Hero from "@/components/Hero";
import SearchBar from "@/components/SearchBar";
import StatsCards from "@/components/StatsCards";
import FeaturedSections from "@/components/FeaturedSections";

/**
 * Homepage — fully static, composed of server + client components.
 * No runtime data fetching. All content from static mock data.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <SearchBar />
      <StatsCards />
      <FeaturedSections />
    </>
  );
}
