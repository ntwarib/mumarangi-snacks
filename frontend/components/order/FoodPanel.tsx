"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Minus,
  Plus,
  Clock3,
  Flame,
  ShoppingCart,
  Star,
} from "lucide-react";

interface Props {
  dish: any;
}

export default function FoodPanel({ dish }: Props) {

  const [quantity, setQuantity] = useState(1);

  return (

    <div className="sticky top-28 overflow-hidden rounded-[36px] border border-[#234323] bg-[#0B1F0B]">

      {/* IMAGE */}

      <div className="relative h-[380px]">

        <Image
          src={dish.image}
          alt={dish.name}
          fill
          className="object-cover"
        />

        {dish.popular && (

          <div className="absolute left-6 top-6 rounded-full bg-[#F4C21D] px-5 py-2 text-sm font-bold text-black">
            Chef's Choice
          </div>

        )}

      </div>

      {/* CONTENT */}

      <div className="p-8">

        <div className="flex items-start justify-between">

          <div>

            <h2 className="font-[family:var(--font-bebas)] text-5xl uppercase text-white">
              {dish.name}
            </h2>

            <div className="mt-3 flex items-center gap-2">

              <Star
                size={18}
                fill="#F4C21D"
                className="text-[#F4C21D]"
              />

              <span className="text-gray-300">
                4.9 Rating
              </span>

            </div>

          </div>

          <h3 className="text-4xl font-bold text-[#F4C21D]">
            €{dish.price.toFixed(2)}
          </h3>

        </div>

        {/* DESCRIPTION */}

        <p className="mt-7 leading-8 text-gray-300">
          {dish.description}
        </p>

        {/* QUICK INFO */}

        <div className="mt-8 grid grid-cols-2 gap-4">

          <div className="rounded-2xl bg-[#102610] p-5">

            <div className="flex items-center gap-3">

              <Clock3 className="text-[#F4C21D]" />

              <div>

                <p className="text-sm text-gray-400">
                  Preparation
                </p>

                <h4 className="font-semibold text-white">
                  25 min
                </h4>

              </div>

            </div>

          </div>

          <div className="rounded-2xl bg-[#102610] p-5">

            <div className="flex items-center gap-3">

              <Flame className="text-[#F4C21D]" />

              <div>

                <p className="text-sm text-gray-400">
                  Calories
                </p>

                <h4 className="font-semibold text-white">
                  {dish.nutrition.calories}
                </h4>

              </div>

            </div>

          </div>

        </div>

        {/* INGREDIENTS */}

        <h3 className="mt-10 text-xl font-bold text-[#F4C21D]">
          Ingredients
        </h3>

        <div className="mt-5 flex flex-wrap gap-3">

          {dish.ingredients.map((item: string) => (

            <span
              key={item}
              className="rounded-full border border-[#234323] bg-[#102610] px-4 py-2 text-sm text-white"
            >
              {item}
            </span>

          ))}

        </div>

        {/* NUTRITION */}

        <h3 className="mt-10 text-xl font-bold text-[#F4C21D]">
          Nutrition
        </h3>

        <div className="mt-5 grid grid-cols-2 gap-4">

          {Object.entries(dish.nutrition).map(([key, value]) => (

            <div
              key={key}
              className="rounded-2xl bg-[#102610] p-4"
            >

              <p className="capitalize text-sm text-gray-400">
                {key}
              </p>

              <h4 className="mt-2 font-bold text-white">
                {value as string}
              </h4>

            </div>

          ))}

        </div>

        {/* QUANTITY */}

        <div className="mt-10 flex items-center justify-between">

          <div className="flex items-center rounded-full border border-[#234323]">

            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="p-4 text-white"
            >
              <Minus size={18} />
            </button>

            <span className="w-12 text-center text-xl font-bold text-white">
              {quantity}
            </span>

            <button
              onClick={() => setQuantity(quantity + 1)}
              className="p-4 text-white"
            >
              <Plus size={18} />
            </button>

          </div>

          <h3 className="text-4xl font-bold text-[#F4C21D]">
            €{(dish.price * quantity).toFixed(2)}
          </h3>

        </div>

        {/* BUTTON */}

        <button className="mt-10 flex w-full items-center justify-center gap-3 rounded-full bg-[#F4C21D] py-5 text-lg font-bold text-black transition hover:scale-[1.03]">

          <ShoppingCart size={22} />

          Add to Order

        </button>

      </div>

    </div>

  );

}