import SnackGrid from "@/components/snacks/SnackGrid";

export default function SnacksPage() {
  return (
    <main className="bg-[#061706] pt-32">

      <section className="mx-auto max-w-7xl px-6 py-16 text-center">

        <p className="font-semibold uppercase tracking-[0.35em] text-[#F4C21D]">
          OUR SNACKS
        </p>

        <h1 className="mt-6 font-[family:var(--font-bebas)] text-6xl text-white md:text-7xl">
          Traditional Rwandan Snacks
        </h1>

        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-300">
          Discover freshly prepared Amandazi, Sambusa, Chapati and many
          other traditional Rwandan specialties, handcrafted with authentic
          recipes and quality ingredients.
        </p>

      </section>

      <SnackGrid />

    </main>
  );
}