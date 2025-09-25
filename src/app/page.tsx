import FeaturedSection from "@/components/featuredSection";
import Footer from "@/components/footer";
import HeroSection from "@/components/heroSection";
import SkillCards from "@/components/skillsCards";
import { Experience } from "@/components/experience";

export default function Home() {
  return (
    <main className="min-h-screen bg-black/[0.96] antialiased bg-grid-white/[0.2]">
    <HeroSection/>
    <FeaturedSection/>
    <SkillCards/>
    </main>
  );
}
