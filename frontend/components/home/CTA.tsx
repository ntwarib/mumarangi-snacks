import Link from "next/link";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-[#081908] py-32">

      {/* Background Glow */}

      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F4C21D]/10 blur-[180px]" />

      <div className="relative mx-auto max-w-5xl rounded-[40px] border border-[#234323] bg-[#102610] px-8 py-20 text-center shadow-2xl">

        <p className="font-semibold uppercase tracking-[0.35em] text-[#F4C21D]">
          READY TO ORDER?
        </p>

        <h2 className="mt-6 font-[family:var(--font-bebas)] text-6xl text-white">
          Taste Rwanda Today
        </h2>

        <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-gray-300">
          Discover authentic homemade Rwandan snacks prepared with
          tradition, passion and quality ingredients.
        </p>

        <div className="mt-12 flex flex-wrap justify-center gap-6">

          <Link
            href="/order"
            className="rounded-full bg-[#F4C21D] px-10 py-4 text-lg font-semibold text-black transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(244,194,29,0.4)]"
          >
            Order Now
          </Link>

          <Link
            href="/contact"
            className="rounded-full border border-[#78B43D] px-10 py-4 text-lg font-semibold text-white transition-all duration-300 hover:bg-[#78B43D]"
          >
            Contact Us
          </Link>

        </div>

      </div>

    </section>
  );
}