import {
  ShoppingBasket,
  MessageCircle,
  UtensilsCrossed,
  ArrowDown,
} from "lucide-react";

export default function HowItWorks() {
  return (
    <section className="rounded-[32px] border border-[#234323] bg-[#0B1F0B] p-8">

      <p className="font-serif text-2xl italic text-[#78B43D]">
        Simple Process
      </p>

      <h2 className="mt-2 font-[family:var(--font-bebas)] text-5xl uppercase text-white">
        How It Works
      </h2>

      <div className="mt-10 space-y-4">

        {/* STEP 1 */}

        <div className="flex items-center gap-5 rounded-3xl bg-[#102610] p-6">

          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F4C21D] text-black">

            <ShoppingBasket size={30} />

          </div>

          <div>

            <h3 className="text-xl font-bold text-white">
              Choose Your Favourite Meal
            </h3>

            <p className="mt-2 text-gray-300">
              Browse authentic Rwandan meals, snacks and drinks.
            </p>

          </div>

        </div>

        <div className="flex justify-center">

          <ArrowDown className="text-[#F4C21D]" />

        </div>

        {/* STEP 2 */}

        <div className="flex items-center gap-5 rounded-3xl bg-[#102610] p-6">

          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#78B43D] text-white">

            <MessageCircle size={30} />

          </div>

          <div>

            <h3 className="text-xl font-bold text-white">
              Contact Us
            </h3>

            <p className="mt-2 text-gray-300">
              Place your order quickly through WhatsApp, phone or email.
            </p>

          </div>

        </div>

        <div className="flex justify-center">

          <ArrowDown className="text-[#F4C21D]" />

        </div>

        {/* STEP 3 */}

        <div className="flex items-center gap-5 rounded-3xl bg-[#102610] p-6">

          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F4C21D] text-black">

            <UtensilsCrossed size={30} />

          </div>

          <div>

            <h3 className="text-xl font-bold text-white">
              Enjoy Your Meal
            </h3>

            <p className="mt-2 text-gray-300">
              Freshly prepared Rwandan flavours ready for pickup or delivery.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}