import Link from "next/link";

export default function FooterCTA() {
  return (
    <section className="relative overflow-hidden rounded-[36px] border border-[#234323] bg-gradient-to-r from-[#0B1F0B] via-[#102610] to-[#0B1F0B] p-10 lg:p-16">

      {/* Background Glow */}

      <div className="absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[#78B43D]/10 blur-[120px]" />

      <div className="absolute -right-20 top-0 h-72 w-72 rounded-full bg-[#F4C21D]/10 blur-[120px]" />

      <div className="relative flex flex-col items-center text-center">

        <p className="font-serif text-3xl italic text-[#78B43D]">
          Ready to Taste Rwanda?
        </p>

        <h2 className="mt-5 font-[family:var(--font-bebas)] text-5xl uppercase leading-none text-white md:text-7xl">

          LET'S MAKE YOUR

          <span className="block text-[#F4C21D]">

            NEXT MEAL SPECIAL

          </span>

        </h2>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-300">

          Freshly prepared Rwandan meals, snacks and drinks
          made with love and authentic ingredients.

        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-5">

          <Link
            href="/order"
            className="rounded-full bg-[#F4C21D] px-10 py-4 font-bold text-black transition duration-300 hover:scale-105"
          >
            ORDER NOW
          </Link>

          <a
            href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[#F4C21D] px-10 py-4 font-bold text-white transition duration-300 hover:bg-[#F4C21D] hover:text-black"
          >
            CONTACT US
          </a>

        </div>

      </div>

    </section>
  );
}