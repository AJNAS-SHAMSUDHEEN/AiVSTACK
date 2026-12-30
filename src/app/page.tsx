import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { ServicesSection } from "@/components/home/ServicesSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { ProcessSection } from "@/components/home/ProcessSection";
import { FaqSection } from "@/components/home/FaqSection";
import { TechLogos } from "@/components/home/TechLogos";
import { ContactSection } from "@/components/home/ContactSection";
import { ConnectedNetworkBg } from "@/components/home/ConnectedNetworkBg";
import { getPublicWorks } from "@/lib/firebase/works";

export const revalidate = 60;

export default async function HomePage() {
  const works = await getPublicWorks();

  return (
    <div className="flex min-h-screen flex-col relative bg-[var(--ink)] text-white">
      <ConnectedNetworkBg />
      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <ServicesSection />
          <WhyChooseUs />
          <FeaturedProjects works={works} />
          <ProcessSection />
          <FaqSection />
          <TechLogos />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}
