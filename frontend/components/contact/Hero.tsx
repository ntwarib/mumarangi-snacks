import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">

      {/* Background Glow */}

      <div className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-[#78B43D]/10 blur-[170px]" />

      <div className="absolute right-0 top-0 h-[600px] w-[600px] rounded-full bg-[#F4C21D]/10 blur-[180px]" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-16 px-6 pt-32 pb-20 lg:flex-row">

        {/* LEFT */}

        <div className="flex-1">

          <p className="font-serif text-4xl italic text-[#78B43D]">
            Contact Us 🌿
          </p>

          <h1 className="mt-5 font-[family:var(--font-bebas)] text-6xl uppercase leading-[0.95] text-white md:text-7xl">

            LET'S BRING

            <span className="block text-[#F4C21D]">
              RWANDA'S FLAVOURS
            </span>

            TO YOUR TABLE

          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-gray-300">

            Whether you're placing an order, planning an event,
            or simply have a question, we'd love to hear from you.

          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <Link
              href="/order"
              className="rounded-full bg-[#F4C21D] px-8 py-4 font-bold text-black transition hover:scale-105"
            >
              ORDER NOW
            </Link>

            <a
              href="#contact-cards"
              className="rounded-full border border-[#315531] px-8 py-4 font-bold text-white transition hover:border-[#F4C21D]"
            >
              CONTACT US
            </a>

          </div>

        </div>

        {/* RIGHT */}

        <div className="relative flex flex-1 justify-center">

          <div className="absolute h-[420px] w-[420px] rounded-full bg-[#F4C21D]/15 blur-[100px]" />

          <Image
            src="/images/contact/contact-hero.png"
            alt="Mumarangi Snacks"
            width={700}
            height={700}
            priority
            className="relative z-10 w-full max-w-[650px] object-contain"
          />

        </div>

      </div>

    </section>
  );
}