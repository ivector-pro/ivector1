/**
 * I-VECTOR Landing Page
 * World-class premium design with cyber-security theme
 */

import {
  Navbar,
  HeroSection,
  FeaturesGrid,
  ToolsShowcase,
  StatsCounter,
  CTASection,
  Footer
} from '@/components/landing';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesGrid />
        <ToolsShowcase />
        <StatsCounter />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
