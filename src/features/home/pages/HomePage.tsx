import { MainLayout } from '../../../shared/layout/MainLayout';
import { FeaturedSection } from '../components/featured/FeaturedSection';
import { HeroSection } from '../components/hero/HeroSection';
import { HowItWorksSection } from '../components/how/HowItWorksSection';
import { OccasionsSection } from '../components/occasion/OccasionsSection';
import { StatsSection } from '../components/stats/StatsSection';

export const HomePage = () => {
  return (
    <MainLayout>
      <HeroSection />
      <OccasionsSection />
      <FeaturedSection />
      <StatsSection />
      <HowItWorksSection />
    </MainLayout>
  );
};
