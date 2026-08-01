"use client";

import { useState } from "react";
import Image from "next/image";
import SnackModal from "./SnackModal";

const snacks = [
  {
    id: 1,
    name: "Sambusa",
    image: "/images/snacks/sambusa.png",
    subtitle: "Traditional Favourite",
    description:
      "Sambusa is one of Rwanda's most loved traditional snacks. Freshly handmade using carefully selected ingredients and authentic family recipes, every bite offers a perfectly crispy outside with a rich, flavorful filling. Whether enjoyed as a quick snack or shared during celebrations, Sambusa brings the warmth and tradition of Rwanda to every table.",
  },
  {
    id: 2,
    name: "Chapati",
    image: "/images/snacks/chapati.png",
    subtitle: "Freshly Handmade",
    description:
      "Chapati is a soft layered flatbread enjoyed across Rwanda. Prepared fresh every day, it pairs perfectly with tea, beans, meat, vegetables or your favourite homemade dishes.",
  },
  {
    id: 3,
    name: "Amandazi",
    image: "/images/snacks/amandazi.png",
    subtitle: "Traditional Favourite",
    description:
      "Amandazi are soft, fluffy traditional Rwandan doughnuts with a light sweetness and golden finish. Perfect for breakfast, celebrations or enjoying with tea and coffee.",
  },
];

export default function SnackGrid() {
  const [selected, setSelected] = useState<typeof snacks[number] | null>(null);

  return (
    <section className="mx-auto max-w-[1500px] px-6 pb-32">

      <div className="grid gap-8 lg:grid-cols-3">

        {snacks.map((snack) => (

          <button
            key={snack.id}
            type="button"
            onClick={() => setSelected(snack)}
            className="group overflow-hidden rounded-[32px] border border-[#234323] bg-[#0B1F0B] transition-all duration-300 hover:-translate-y-2 hover:border-[#F4C21D] hover:shadow-[0_25px_60px_rgba(0,0,0,.35)]"
          >

            <div className="flex h-[320px] items-center justify-center bg-gradient-to-b from-[#143214] to-[#0B1F0B] p-8">

              <Image
                src={snack.image}
                alt={snack.name}
                width={350}
                height={350}
                className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
              />

            </div>

            <div className="p-8">

              <h3 className="font-[family:var(--font-bebas)] text-5xl uppercase text-white">

                {snack.name}

              </h3>

              <p className="mt-3 text-[#F4C21D]">

                {snack.subtitle}

              </p>

              <div className="mt-8">

                <span className="rounded-full border border-[#F4C21D] px-6 py-3 font-semibold text-[#F4C21D] transition group-hover:bg-[#F4C21D] group-hover:text-black">

                  View Details

                </span>

              </div>

            </div>

          </button>

        ))}

      </div>

      <div className="mt-32 rounded-[40px] border border-[#234323] bg-[#0B1F0B] p-12 text-center">

        <p className="font-semibold uppercase tracking-[0.35em] text-[#F4C21D]">
          Looking for Something Else?
        </p>

        <h2 className="mt-5 font-[family:var(--font-bebas)] text-6xl uppercase text-white">
          We Prepare More Than These
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg leading-9 text-gray-300">
          Besides Sambusa, Chapati and Amandazi, Mumarangi prepares many
          traditional Rwandan meals and snacks on request. If you are looking
          for a favourite dish from home, simply contact us and we will gladly
          prepare it fresh for you.
        </p>

        <button className="mt-10 rounded-full border-2 border-[#F4C21D] px-12 py-5 text-lg font-bold text-[#F4C21D] transition hover:bg-[#F4C21D] hover:text-black">

          Request a Traditional Dish

        </button>

      </div>

      <SnackModal
        snack={selected}
        open={!!selected}
        onClose={() => setSelected(null)}
      />

    </section>
  );
}