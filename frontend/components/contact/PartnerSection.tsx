import Image from "next/image";
import Link from "next/link";

export default function PartnerSection() {
  return (
    <section className="overflow-hidden rounded-[36px] border border-[#234323] bg-[#0B1F0B]">

      <div className="grid lg:grid-cols-2">

        {/* IMAGE */}

        <div className="relative min-h-[380px]">

          <Image
            src="/images/contact/partner.jpg"
            alt="Become Our Partner"
            fill
            className="object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0B1F0B]/40" />

        </div>

        {/* CONTENT */}

        <div className="flex flex-col justify-center p-10 lg:p-14">

          <p className="font-serif text-3xl italic text-[#78B43D]">
            Partnership
          </p>

          <h2 className="mt-4 font-[family:var(--font-bebas)] text-6xl uppercase leading-none text-white">

            BECOME

            <span className="block text-[#F4C21D]">

              OUR PARTNER

            </span>

          </h2>

          <p className="mt-8 text-lg leading-8 text-gray-300">

            Are you planning an event, festival, wedding,
            company gathering or cultural celebration?

            <br /><br />

            Mumarangi proudly provides authentic Rwandan
            meals and snacks for every occasion.

            Let's create unforgettable memories together.

          </p>

          <div className="mt-10">

            <Link
              href="/contact"
              className="inline-flex items-center rounded-full bg-[#F4C21D] px-8 py-4 font-bold text-black transition duration-300 hover:scale-105"
            >

              Let's Work Together →

            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}