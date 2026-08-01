"use client";

import Image from "next/image";

import { Dish } from "./types";

interface Props {
  dish: Dish;
  onClick: () => void;
}

export default function MenuCard({
  dish,
  onClick,
}: Props) {

  return (

    <button
      onClick={onClick}
      className="group overflow-hidden rounded-[26px] border border-[#234323] bg-[#0B1F0B] transition-all duration-300 hover:-translate-y-2 hover:border-[#F4C21D] hover:shadow-[0_20px_40px_rgba(0,0,0,.35)]"
    >

      {/* IMAGE */}

      <div className="flex h-[220px] items-center justify-center bg-gradient-to-b from-[#143214] to-[#0B1F0B] p-6">

        <Image
          src={dish.image}
          alt={dish.name}
          width={220}
          height={220}
          className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
        />

      </div>

      {/* CONTENT */}

      <div className="space-y-4 p-6">

        <div className="flex items-start justify-between gap-4">

          <div>

            <h3 className="font-[family:var(--font-bebas)] text-3xl uppercase leading-none text-white">

              {dish.name}

            </h3>

            <div className="mt-2 flex items-center gap-2">

              <span className="text-[#F4C21D]">

                ★★★★★

              </span>

              <span className="text-sm text-gray-400">

                4.9

              </span>

            </div>

          </div>

          <span className="text-2xl font-bold text-[#F4C21D]">

            €{dish.price.toFixed(2)}

          </span>

        </div>

        <p className="line-clamp-2 text-sm leading-7 text-gray-300">

          {dish.description}

        </p>

        <div className="flex items-center justify-between pt-2">

          <span className="rounded-full border border-[#234323] bg-[#102610] px-4 py-2 text-xs uppercase tracking-wider text-[#F4C21D]">

            {dish.category}

          </span>

          <span className="font-semibold text-[#F4C21D] transition group-hover:translate-x-1">

            View Meal →

          </span>

        </div>

      </div>

    </button>

  );

}