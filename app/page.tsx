import Navigation from '@/components/Navigation';
import ScrollProgress from '@/components/ScrollProgress';
import Hero from '@/components/Hero';
import TrustBadges from '@/components/TrustBadges';
import ProblemStatement from '@/components/ProblemStatement';
import SolutionOverview from '@/components/SolutionOverview';
import CoreFeatures from '@/components/CoreFeatures';
import LiveStats from '@/components/LiveStats';
import MobileApp from '@/components/MobileApp';
import TargetAudience from '@/components/TargetAudience';
import CompetitiveAdvantage from '@/components/CompetitiveAdvantage';
import SocialProof from '@/components/SocialProof';
import Pricing from '@/components/Pricing';
import FAQ from '@/components/FAQ';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <main className="min-h-screen bg-black text-white">
      <Navigation />
      <Hero />
      <TrustBadges />
      <ProblemStatement />
      <SolutionOverview />
      <CoreFeatures />
      <LiveStats />
      <MobileApp />
      <TargetAudience />
      <CompetitiveAdvantage />
      <SocialProof />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
    </>
  );
}
