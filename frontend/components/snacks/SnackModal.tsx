"use client";

import Image from "next/image";
import {
  Leaf,
  ChefHat,
  Flame,
  UtensilsCrossed,
  MessageCircle,
} from "lucide-react";

interface Snack {
  id: number;
  name: string;
  image: string;
  subtitle: string;
  description: string;
}

interface Props {
  open: boolean;
  snack: Snack | null;
  onClose: () => void;
}

export default function SnackModal({
  open,
  snack,
  onClose,
}: Props) {
  if (!open || !snack) return null;

  const whatsapp = encodeURIComponent(`Hello Mumarangi,

I would like to know more about:

${snack.name}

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
          rounded-3xl
          bg-[#081A08]
          shadow-[0_30px_80px_rgba(0,0,0,.55)]
        "
      >

        {/* Close */}

        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl font-bold text-black transition hover:rotate-90"
        >
          ×
        </button>

        {/* Hero */}

        <div className="relative overflow-hidden bg-gradient-to-b from-[#143214] via-[#0E240E] to-[#081A08] px-5 pt-4 pb-3">

          <div className="absolute left-1/2 top-8 h-32 w-32 -translate-x-1/2 rounded-full bg-[#F4C21D]/20 blur-[70px]" />

          <div className="relative flex justify-center">

            <Image
              src={snack.image}
              alt={snack.name}
              width={150}
              height={150}
              className="max-h-[110px] w-auto object-contain drop-shadow-[0_18px_30px_rgba(0,0,0,.45)]"
            />

          </div>

          <h2 className="mt-4 text-center font-[family:var(--font-bebas)] text-3xl uppercase leading-none text-white md:text-4xl">

            {snack.name}

          </h2>

          <p className="mt-2 text-center text-sm text-[#F4C21D]">

            {snack.subtitle}

          </p>

        </div>

        {/* Content */}

        <div className="space-y-4 p-4 md:space-y-5 md:p-5">

          <div>

            <h4 className="mb-2 font-semibold text-[#F4C21D]">
              Description
            </h4>

            <p className="text-sm leading-6 text-gray-300">

              {snack.description}

            </p>

          </div>

                 <div className="grid gap-4 sm:grid-cols-2">

            <div className="flex items-center gap-4 rounded-2xl border border-[#234323] bg-[#102610] p-4">

              <Leaf className="h-7 w-7 text-[#F4C21D]" />

              <div>

                <h4 className="font-semibold text-white">
                  Fresh Ingredients
                </h4>

                <p className="text-sm text-gray-400">
                  Carefully selected every day.
                </p>

              </div>

            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-[#234323] bg-[#102610] p-4">

              <ChefHat className="h-7 w-7 text-[#F4C21D]" />

              <div>

                <h4 className="font-semibold text-white">
                  Handmade
                </h4>

                <p className="text-sm text-gray-400">
                  Prepared with care and passion.
                </p>

              </div>

            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-[#234323] bg-[#102610] p-4">

              <Flame className="h-7 w-7 text-[#F4C21D]" />

              <div>

                <h4 className="font-semibold text-white">
                  Freshly Cooked
                </h4>

                <p className="text-sm text-gray-400">
                  Made fresh for every order.
                </p>

              </div>

            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-[#234323] bg-[#102610] p-4">

              <UtensilsCrossed className="h-7 w-7 text-[#F4C21D]" />

              <div>

                <h4 className="font-semibold text-white">
                  Authentic Recipe
                </h4>

                <p className="text-sm text-gray-400">
                  Traditional Rwandan flavour.
                </p>

              </div>

            </div>

          </div>

          <a
            href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=${whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 flex h-12 w-full items-center justify-center gap-3 rounded-full bg-[#F4C21D] text-base font-bold text-black transition-all duration-300 hover:scale-[1.02] hover:bg-[#FFD54A]"
          >

            <MessageCircle className="h-5 w-5" />

            Ask on WhatsApp

          </a>

          <p className="text-center text-xs text-gray-500">
            Contact Mumarangi directly via WhatsApp for more information or to
            place an order.
          </p>

        </div>

      </div>

    </div>
  );
}
