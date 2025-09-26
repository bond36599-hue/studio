import { Hero } from "@/components/landing/hero";
import { Stats } from "@/components/landing/stats";
import { MarqueeSection } from "@/components/landing/marquee-section";
import { FeatureSections } from "@/components/landing/feature-sections";
import { CommunityVoices } from "@/components/landing/community-voices";
import { CallToAction } from "@/components/landing/call-to-action";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <MarqueeSection />
      <FeatureSections />
      <CommunityVoices />
      <CallToAction />
    </>
  );
}
