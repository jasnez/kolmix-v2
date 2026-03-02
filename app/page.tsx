import { Header } from "@/components/layout/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { BrandsSection } from "@/components/sections/BrandsSection";
import { FeaturedSection } from "@/components/sections/FeaturedSection";
import { CategoriesSection } from "@/components/sections/CategoriesSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { CertificatesSection } from "@/components/sections/CertificatesSection";
import { RecipesSection } from "@/components/sections/RecipesSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { NewsSection } from "@/components/sections/NewsSection";
import { Footer } from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <BrandsSection />
        <FeaturedSection />
        <CategoriesSection />
        <StatsSection />
        <AboutSection />
        <CertificatesSection />
        <RecipesSection />
        <CtaSection />
        <NewsSection />
        <Footer />
      </main>
    </>
  );
}
