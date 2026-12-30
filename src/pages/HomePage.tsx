import { HeroSection } from '../components/HeroSection';
import { TransportModesSection } from '../components/TransportModesSection';
import { PackingSection } from '../components/PackingSection';
import { DestinationsShowcase } from '../components/DestinationsShowcase';
import { ExperiencesPreviewSection } from '../components/ExperiencesPreviewSection';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { TravelGuideSection } from '../components/TravelGuideSection';

export function HomePage() {
  return (
    <main>
      <HeroSection />
      <TransportModesSection />
      <PackingSection />
      <DestinationsShowcase />
      <ExperiencesPreviewSection />
      <HowItWorksSection />
      <TravelGuideSection />
    </main>
  );
}
