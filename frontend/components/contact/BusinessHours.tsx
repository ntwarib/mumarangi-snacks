import {
  Clock3,
  CheckCircle2,
} from "lucide-react";

export default function BusinessHours() {
  return (
    <section className="rounded-[32px] border border-[#234323] bg-[#0B1F0B] p-8">

      <div className="flex items-center gap-4">

        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F4C21D] text-black">

          <Clock3 size={32} />

        </div>

        <div>

          <p className="font-serif text-2xl italic text-[#78B43D]">
            Opening Hours
          </p>

          <h2 className="font-[family:var(--font-bebas)] text-5xl uppercase text-white">

            We're Here

          </h2>

        </div>

      </div>

      <div className="mt-10 space-y-5">

        <div className="flex items-center justify-between rounded-2xl bg-[#102610] px-6 py-5">

          <span className="text-white">
            Monday – Friday
          </span>

          <span className="font-bold text-[#F4C21D]">
            09:00 – 20:00
          </span>

        </div>

        <div className="flex items-center justify-between rounded-2xl bg-[#102610] px-6 py-5">

          <span className="text-white">
            Saturday
          </span>

          <span className="font-bold text-[#F4C21D]">
            10:00 – 18:00
          </span>

        </div>

        <div className="flex items-center justify-between rounded-2xl bg-[#102610] px-6 py-5">

          <span className="text-white">
            Sunday
          </span>

          <span className="font-bold text-red-400">
            Closed
          </span>

        </div>

      </div>

      <div className="mt-10 rounded-3xl border border-[#234323] bg-[#102610] p-6">

        <div className="flex items-center gap-3">

          <CheckCircle2 className="text-[#78B43D]" />

          <p className="font-semibold text-white">

            Fresh food prepared on request

          </p>

        </div>

      </div>

    </section>
  );
}