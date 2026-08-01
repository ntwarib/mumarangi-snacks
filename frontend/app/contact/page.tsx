import Hero from "@/components/contact/Hero";
import ContactCards from "@/components/contact/ContactCards";
import BusinessHours from "@/components/contact/BusinessHours";
import HowItWorks from "@/components/contact/HowItWorks";
import PartnerSection from "@/components/contact/PartnerSection";
import FooterCTA from "@/components/contact/FooterCTA";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#061706]">

      <Hero />

      <section className="mx-auto max-w-7xl px-6 pb-24">

        <ContactCards />

        <div className="mt-8 grid gap-8 lg:grid-cols-2">

          <BusinessHours />

          <HowItWorks />

        </div>

        <div className="mt-8">

          <PartnerSection />

        </div>

        <div className="mt-10">

          <FooterCTA />

        </div>

      </section>

    </main>
  );
}