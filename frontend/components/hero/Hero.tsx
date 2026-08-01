import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#061706]">

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(244,194,29,.08),transparent_30%)]" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_70%,rgba(120,180,61,.08),transparent_35%)]" />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20" />

      <div className="
        relative
        mx-auto
        grid
        min-h-screen
        max-w-[1500px]
        items-center
        gap-10
        px-6
        pt-28
        lg:grid-cols-2
        lg:px-10
      ">

        <HeroContent />

        <HeroImage />

      </div>

    </section>
  );
}