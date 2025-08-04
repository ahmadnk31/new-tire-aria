
import { HeroSection } from "./HeroSection";
import { CategorySection } from "./CategorySection";
import { ProductGrid } from "./ProductGrid";
import { TodaysForYouSection } from "./TodaysForYouSection";
import { HeroCarousel } from "../HeroCarousel";

export const Store = () => {
  

  return (
    <div className="min-h-screen">
      <HeroCarousel />
      <CategorySection />
      <TodaysForYouSection sectionTitle="Todays For You!" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProductGrid sectionTitle="Featured Products" showAllButton={true} featuredOnly={true} />
      </div>
    </div>
  );
};