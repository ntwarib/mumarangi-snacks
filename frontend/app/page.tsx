import Hero from "@/components/hero/Hero";
import FeatureBar from "@/components/home/FeatureBar";
import FeaturedSnacks from "@/components/home/FeaturedSnacks";
import OurStory from "@/components/home/OurStory";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Testimonials from "@/components/home/Testimonials";
import CTA from "@/components/home/CTA";

export default function HomePage() {
  return (
    <main className="overflow-x-hidden">

      <Hero />

      <FeatureBar />

      <FeaturedSnacks />

      <OurStory />

      <WhyChooseUs />

      <Testimonials />

      <CTA />

    </main>
  );
}