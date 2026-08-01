import Image from "next/image";
import Link from "next/link";

export default function OurStory() {
  return (
    <section className="bg-[#0B1F0B] py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-20 px-6 lg:grid-cols-2">

        {/* Image */}

        <div className="relative">

          <div className="absolute -left-6 -top-6 h-40 w-40 rounded-full bg-[#F4C21D]/10 blur-3xl" />

          <Image
            src="/images/story/rwanda.png"
            alt="Traditional Rwandan Food"
            width={700}
            height={700}
            className="rounded-3xl object-cover shadow-2xl"
          />

        </div>

        {/* Content */}

        <div>

          <p className="font-semibold uppercase tracking-[0.35em] text-[#F4C21D]">
            OUR STORY
          </p>

          <h2 className="mt-4 font-[family:var(--font-bebas)] text-6xl text-white">
            Bringing Rwanda Closer to You
          </h2>

          <p className="mt-8 text-lg leading-9 text-gray-300">
            Mumarangi Snacks was founded with one simple mission:
            to bring the authentic taste of Rwanda to families and food lovers
            across Germany.
          </p>

          <p className="mt-6 text-lg leading-9 text-gray-400">
            Every Sambusa, Amandazi and Chapati is prepared using
            traditional recipes, quality ingredients and the same care
            that has been shared through generations.
          </p>

          <Link
            href="/about"
            className="mt-10 inline-flex rounded-full bg-[#F4C21D] px-8 py-4 font-semibold text-black transition hover:scale-105"
          >
            Learn More
          </Link>

        </div>

      </div>
    </section>
  );
}