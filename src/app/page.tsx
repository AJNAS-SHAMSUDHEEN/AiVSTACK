import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { ClientLogosSection } from "@/components/home/ClientLogosSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { ProcessSection } from "@/components/home/ProcessSection";
import { FaqSection } from "@/components/home/FaqSection";
import { ContactSection } from "@/components/home/ContactSection";
import { ConnectedNetworkBg } from "@/components/home/ConnectedNetworkBg";
import { getPublicWorks } from "@/lib/firebase/works";
import { getPublicClientLogos } from "@/lib/firebase/clients";
import { HOME_FAQS, buildFaqJsonLd } from "@/lib/seo";

export const revalidate = 60;

export default async function HomePage() {
  const [works, clientLogos] = await Promise.all([
    getPublicWorks(),
    getPublicClientLogos(),
  ]);

  return (
    <div className="flex min-h-screen flex-col relative bg-[var(--cloud)] text-[var(--ink)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildFaqJsonLd(HOME_FAQS)).replace(/</g, "\\u003c"),
        }}
      />
      {/* Seamless soft brand-kit cyan top wash spanning Navbar + Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[720px] bg-gradient-to-b from-[#E4FCFF]/95 via-[#F1FDFF]/75 to-transparent z-0"
      />
      <ConnectedNetworkBg />
      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <ClientLogosSection logos={clientLogos} />
          <ServicesSection />
          <FeaturedProjects works={works} />
          <ProcessSection />
          <WhyChooseUs />
          <FaqSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}
