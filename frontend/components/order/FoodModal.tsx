"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Dish } from "./types";

interface Props {
  open: boolean;
  dish: Dish | null;
  onClose: () => void;
}

export default function FoodModal({
  open,
  dish,
  onClose,
}: Props) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [dish]);

  if (!open || !dish) return null;

  const total = (dish.price * quantity).toFixed(2);

  const whatsapp = encodeURIComponent(`Hello Mumarangi,

I would like to order:

${dish.name}

Quantity: ${quantity}

Total: €${total}

Thank you!`);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="
          relative
          w-full
          max-w-md
          max-h-[92vh]
          overflow-y-auto
          overflow-x-hidden
          rounded-[28px]
          bg-[#081A08]
          shadow-[0_30px_80px_rgba(0,0,0,.55)]
        "
      >
        {/* Close Button */}

        <button
          type="button"
          onClick={onClose}
          className="
            absolute
            right-3
            top-3
            z-30
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            bg-white
            text-xl
            font-bold
            text-black
            transition
            hover:rotate-90
          "
        >
          ×
        </button>

        {/* Hero */}

        <div className="relative overflow-hidden bg-gradient-to-b from-[#143214] via-[#0E240E] to-[#081A08] px-5 pt-3 pb-2">

          <div className="absolute left-1/2 top-6 h-28 w-28 -translate-x-1/2 rounded-full bg-[#F4C21D]/20 blur-[60px]" />

          <div className="relative -mt-2 flex justify-center">

            <Image
              src={dish.image}
              alt={dish.name}
              width={135}
              height={135}
              className="max-h-[95px] w-auto object-contain drop-shadow-[0_18px_30px_rgba(0,0,0,.45)]"
            />

          </div>

          <h2 className="mt-2 text-center font-[family:var(--font-bebas)] text-3xl uppercase leading-none text-white md:text-4xl">

            {dish.name}

          </h2>

          <p className="mt-1 hidden text-center text-sm text-gray-400 md:block">

            Authentic Rwandan Cuisine

          </p>

          <h3 className="mt-2 text-center text-3xl font-bold text-[#F4C21D] md:text-4xl">

            €{dish.price.toFixed(2)}

          </h3>

        </div>

        {/* Content */}

        <div className="space-y-4 p-4 md:space-y-5 md:p-5">

          <div>

            <h4 className="mb-2 font-semibold text-[#F4C21D]">
              Description
            </h4>

            <p className="text-sm leading-6 text-gray-300">

              {dish.description}

            </p>

          </div>
<div>

  <h4 className="mb-3 font-semibold text-[#F4C21D]">
    Nutrition
  </h4>

  <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">

    <div className="flex items-center gap-2">
      🔥
      <span className="text-gray-400">Calories:</span>
      <span className="font-semibold text-white">
        {dish.nutrition.calories}
      </span>
    </div>

    <div className="flex items-center gap-2">
      💪
      <span className="text-gray-400">Protein:</span>
      <span className="font-semibold text-white">
        {dish.nutrition.protein}
      </span>
    </div>

    <div className="flex items-center gap-2">
      🌾
      <span className="text-gray-400">Carbs:</span>
      <span className="font-semibold text-white">
        {dish.nutrition.carbs}
      </span>
    </div>

    <div className="flex items-center gap-2">
      🥑
      <span className="text-gray-400">Fat:</span>
      <span className="font-semibold text-white">
        {dish.nutrition.fat}
      </span>
    </div>

  </div>

</div>
          <div>

            <h4 className="mb-2 font-semibold text-[#F4C21D]">
              Ingredients
            </h4>

            <p className="text-sm leading-6 text-gray-300">

              {dish.ingredients.join(" • ")}

            </p>

          </div>
          

          <div className="flex items-center justify-between rounded-2xl border border-[#214121] bg-[#102610] p-4">
                        <div>

              <p className="text-xs uppercase tracking-wider text-gray-400">
                Quantity
              </p>

              <div className="mt-2 flex items-center gap-3">

                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) => Math.max(1, q - 1))
                  }
                  className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-full
                    bg-[#081A08]
                    text-xl
                    text-white
                    transition
                    hover:bg-[#F4C21D]
                    hover:text-black
                  "
                >
                  −
                </button>

                <span className="w-8 text-center text-xl font-bold text-white">

                  {quantity}

                </span>

                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) => q + 1)
                  }
                  className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-full
                    bg-[#F4C21D]
                    text-xl
                    font-bold
                    text-black
                    transition
                    hover:scale-110
                  "
                >
                  +
                </button>

              </div>

            </div>

            <div className="text-right">

              <p className="text-xs uppercase tracking-wider text-gray-400">

                Total

              </p>

              <h3 className="mt-2 text-3xl font-bold text-[#F4C21D]">

                €{total}

              </h3>

            </div>

          </div>

          <a
            href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=${whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="
              flex
              h-12
              w-full
              items-center
              justify-center
              rounded-full
              bg-[#F4C21D]
              text-base
              font-bold
              text-black
              transition-all
              duration-300
              hover:scale-[1.02]
              hover:bg-[#FFD54A]
            "
          >
            🟢 Place Order via WhatsApp
          </a>

          <p className="pb-2 text-center text-xs text-gray-500">
            Your order will be sent directly to Mumarangi via WhatsApp.
          </p>

        </div>

      </div>

    </div>
  );
}