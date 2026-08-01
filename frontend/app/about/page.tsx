import Image from "next/image";
import Link from "next/link";
import {
  Leaf,
  Heart,
  CookingPot,
} from "lucide-react";

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-[#061706] pt-24">

      {/* HERO */}

      <section className="relative">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,.03),transparent_45%)]" />

        <div className="mx-auto grid min-h-screen py-20 max-w-[1600px] items-center gap-20 px-8 gap-12 lg:grid-cols-2">

          {/* LEFT */}

          <div className="relative z-10 max-w-[680px]">

            <p className="font-serif text-5xl italic text-[#78B43D]">
              About Us
            </p>

            <h1 className="mt-6 font-[family:var(--font-bebas)] uppercase leading-[0.88]">

              <span className="block text-5xl md:text-4xl md:text-5xl lg:text-4xl md:text-5xl lg:text-6xl xl:text-8xl text-white">
                MORE THAN
              </span>

              <span className="block text-5xl md:text-4xl md:text-5xl lg:text-4xl md:text-5xl lg:text-6xl xl:text-8xl text-[#F4C21D]">
                SNACKS.
              </span>

              <span className="mt-3 block text-4xl md:text-5xl lg:text-4xl md:text-5xltext-white">
                WE BRING
              </span>

              <span className="block text-5xl md:text-4xl md:text-5xl lg:text-4xl md:text-5xl lg:text-6xltext-4xl md:text-5xl lg:text-6xl text-[#F4C21D]">
                RWANDA
              </span>

              <span className="block text-[5rem] text-white">
                TO YOUR TABLE.
              </span>

            </h1>

            <p className="mt-10 text-base md:text-lg lg:text-xl leading-8 md:leading-9 text-gray-300">

              Mumarangi proudly brings the authentic flavours of Rwanda to
              Germany.

              Beyond our freshly prepared
              <span className="text-[#F4C21D]"> Sambusa</span>,
              <span className="text-[#F4C21D]"> Chapati</span> and
              <span className="text-[#F4C21D]"> Amandazi</span>,
              we also prepare authentic homemade meals including
              <span className="text-[#F4C21D]"> Isombe</span>,
              <span className="text-[#F4C21D]"> Ubugari</span>,
              <span className="text-[#F4C21D]"> Ibishyimbo</span>,
              <span className="text-[#F4C21D]"> Ibijumba Bigeretse</span>,
              <span className="text-[#F4C21D]"> Imyumbati n'Ibishyimbo</span>,
              Brochettes, Dodo and many more traditional favourites prepared
              fresh on request.

            </p>

            <div className="mt-14 flex flex-wrap gap-10">

              <div className="flex items-center gap-4">

                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#F4C21D]/40 bg-[#102610]">

                  <Leaf className="h-8 w-8 text-[#78B43D]" />

                </div>

                <div>

                  <h3 className="text-xl font-bold text-[#78B43D]">
                    Authentic
                  </h3>

                  <p className="text-gray-300">
                    Recipes
                  </p>

                </div>

              </div>

              <div className="flex items-center gap-4">

                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#F4C21D]/40 bg-[#102610]">

                  <CookingPot className="h-8 w-8 text-[#F4C21D]" />

                </div>

                <div>

                  <h3 className="text-xl font-bold text-[#78B43D]">
                    Freshly
                  </h3>

                  <p className="text-gray-300">
                    Prepared
                  </p>

                </div>

              </div>

              <div className="flex items-center gap-4">

                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#F4C21D]/40 bg-[#102610]">

                  <Heart className="h-8 w-8 text-red-400" />

                </div>

                <div>

                  <h3 className="text-xl font-bold text-[#78B43D]">
                    Made With
                  </h3>

                  <p className="text-gray-300">
                    Love
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* RIGHT */}

          <div className="relative flex justify-end">

            <Image
              src="/images/about/isombee.png"
              alt="Traditional Rwandan Food"
              width={1100}
              height={900}
              priority
              className="w-full max-w-md md:max-w-lg lg:max-w-2xl object-contain drop-shadow-[0_60px_120px_rgba(0,0,0,.55)]"
            />

           

          </div>

        </div>

      </section>
            {/* OUR STORY */}

      <section className="border-y border-[#234323] bg-[#081908]">

        <div className="mx-auto grid max-w-[1600px] lg:grid-cols-2">

          {/* Story Image */}

          <div className="overflow-hidden">

            <Image
              src="/images/about/story.png"
              alt="Preparing traditional Rwandan food"
              width={900}
              height={900}
              className="h-full w-full object-cover transition duration-700 hover:scale-105"
            />

          </div>

          {/* Story Content */}

          <div className="flex items-center px-14 py-24 lg:px-20">

            <div className="max-w-[700px]">

              <p className="font-semibold uppercase tracking-[0.35em] text-[#78B43D]">
                OUR STORY
              </p>

              <h2 className="mt-5 font-[family:var(--font-bebas)] text-4xl md:text-5xl lg:text-6xl uppercase leading-none text-white">
                FROM RWANDA,
                <br />
                WITH LOVE.
              </h2>

              <div className="mt-8 h-1 w-28 rounded-full bg-[#F4C21D]" />

              <p className="mt-10 text-xl leading-10 text-gray-300">

                Mumarangi was founded with one dream—to bring the authentic
                taste of Rwanda closer to everyone living in Germany while
                proudly sharing our country's rich culinary heritage.

              </p>

              <p className="mt-8 text-xl leading-10 text-gray-300">

                Every meal carries memories of family gatherings,
                celebrations and traditional recipes passed down through
                generations. We carefully prepare each order using quality
                ingredients, authentic methods and genuine Rwandan
                hospitality.

              </p>

              <p className="mt-8 text-xl leading-10 text-gray-300">

                Whether you are craving a quick snack or a complete
                traditional meal, we prepare every order with the same love,
                care and attention found in homes across Rwanda.

              </p>

            </div>

          </div>

        </div>

      </section>

      {/* TRADITIONAL MEALS */}

      <section className="py-28">

        <div className="mx-auto max-w-[1500px] px-6">

          <div className="text-center">

            <p className="font-semibold uppercase tracking-[0.35em] text-[#F4C21D]">
              WHAT WE PREPARE
            </p>

            <h2 className="mt-5 font-[family:var(--font-bebas)] text-4xl md:text-5xl lg:text-6xl uppercase text-white">
              AUTHENTIC RWANDAN CUISINE
            </h2>

            <p className="mx-auto mt-8 max-w-4xl text-xl leading-10 text-gray-300">

              We proudly prepare much more than snacks. From everyday family
              meals to special occasion dishes, we bring the authentic taste
              of Rwanda to your table.

            </p>

          </div>

          <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

            <div className="rounded-[32px] border border-[#234323] bg-[#102610] p-8 transition hover:-translate-y-2">

              <h3 className="text-3xl font-bold text-[#F4C21D]">
                Snacks
              </h3>

              <ul className="mt-8 space-y-4 text-lg text-gray-300">
                <li>🥟 Sambusa</li>
                <li>🥖 Chapati</li>
                <li>🍩 Amandazi</li>
              </ul>

            </div>

            <div className="rounded-[32px] border border-[#234323] bg-[#102610] p-8 transition hover:-translate-y-2">

              <h3 className="text-3xl font-bold text-[#F4C21D]">
                Traditional Meals
              </h3>

              <ul className="mt-8 space-y-4 text-lg text-gray-300">
                <li>🥬 Isombe</li>
                <li>🌽 Ubugari</li>
                <li>🫘 Ibishyimbo</li>
                <li>🍌 Matoke</li>
              </ul>

            </div>

            <div className="rounded-[32px] border border-[#234323] bg-[#102610] p-8 transition hover:-translate-y-2">

              <h3 className="text-3xl font-bold text-[#F4C21D]">
                Homemade Favourites
              </h3>

              <ul className="mt-8 space-y-4 text-lg text-gray-300">
                <li>🍠 Ibijumba Bigeretse</li>
                <li>🥔 Imyumbati n'Ibishyimbo</li>
                <li>🥬 Dodo</li>
                <li>🍢 Brochettes</li>
              </ul>

            </div>

            <div className="rounded-[32px] border border-[#234323] bg-[#102610] p-8 transition hover:-translate-y-2">

              <h3 className="text-3xl font-bold text-[#F4C21D]">
                On Request
              </h3>

              <ul className="mt-8 space-y-4 text-lg text-gray-300">
                <li>⭐ Family Meals</li>
                <li>🎉 Party Orders</li>
                <li>🥘 Traditional Dishes</li>
                <li>❤️ And Much More</li>
              </ul>

            </div>

          </div>

        </div>

      </section>
            {/* MISSION & VISION */}

      <section className="bg-[#081908] py-28">

        <div className="mx-auto max-w-[1500px] px-6">

          <div className="grid gap-10 lg:grid-cols-2">

            <div className="rounded-[35px] border border-[#234323] bg-[#102610] p-12">

              <p className="font-semibold uppercase tracking-[0.35em] text-[#78B43D]">
                OUR MISSION
              </p>

              <h2 className="mt-5 font-[family:var(--font-bebas)] text-6xl uppercase text-white">
                Sharing Rwanda
                <br />
                Through Food
              </h2>

              <div className="mt-6 h-1 w-24 rounded-full bg-[#F4C21D]" />

              <p className="mt-8 text-xl leading-10 text-gray-300">
                Our mission is to preserve Rwanda's rich culinary heritage by
                preparing authentic homemade meals and snacks using traditional
                recipes, quality ingredients and genuine hospitality. Every dish
                we prepare is an invitation to experience Rwanda's culture,
                warmth and unforgettable flavours.
              </p>

            </div>

            <div className="rounded-[35px] border border-[#234323] bg-[#102610] p-12">

              <p className="font-semibold uppercase tracking-[0.35em] text-[#F4C21D]">
                OUR VISION
              </p>

              <h2 className="mt-5 font-[family:var(--font-bebas)] text-6xl uppercase text-white">
                Bringing Rwanda
                <br />
                Closer Together
              </h2>

              <div className="mt-6 h-1 w-24 rounded-full bg-[#78B43D]" />

              <p className="mt-8 text-xl leading-10 text-gray-300">
                We aspire to become Germany's trusted home for authentic
                Rwandan cuisine—where families, friends and food lovers can
                enjoy the true taste of Rwanda while creating new memories
                around the table.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="pb-32">

        <div className="mx-auto max-w-[1500px] px-6">

          <div className="overflow-hidden rounded-[45px] border border-[#F4C21D]/30 bg-gradient-to-r from-[#102610] via-[#0B1F0B] to-[#102610] p-16 text-center">

            <p className="font-semibold uppercase tracking-[0.35em] text-[#F4C21D]">
              THANK YOU
            </p>

            <h2 className="mt-6 font-[family:var(--font-bebas)] text-4xl md:text-5xl lg:text-6xl uppercase text-white">
              THANK YOU FOR
              <br />
              CHOOSING MUMARANGI
            </h2>

            <p className="mx-auto mt-8 max-w-5xl text-xl leading-10 text-gray-300">
              Whether you're enjoying a quick snack, ordering a traditional
              family meal or celebrating a special occasion, thank you for
              allowing Mumarangi to be part of your table. Every order helps us
              preserve Rwanda's food traditions and proudly share them with our
              community across Germany.
            </p>

            <div className="mt-14 flex flex-col items-center justify-center gap-6 sm:flex-row">

<Link
  href="/order"
  className="rounded-full bg-[#F4C21D] px-14 py-5 text-lg font-bold text-black transition-all duration-300 hover:scale-105 hover:shadow-[0_20px_50px_rgba(244,194,29,.35)]"
>
  Order Now
</Link>

<Link
  href="/contact"
  className="rounded-full border-2 border-[#F4C21D] px-14 py-5 text-lg font-bold text-[#F4C21D] transition-all duration-300 hover:bg-[#F4C21D] hover:text-black"
>
  Contact Us
</Link>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}