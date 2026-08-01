import Link from "next/link";

export default function HeroButtons() {
  return (
    <div className="mt-12 flex flex-wrap gap-6">

      <Link
        href="/order"
        className="
          rounded-full
          bg-[#F4C21D]
          px-10
          py-4
          text-lg
          font-semibold
          text-black
          transition-all
          duration-300
          hover:-translate-y-1
          hover:shadow-[0_12px_35px_rgba(244,194,29,0.45)]
        "
      >
        ORDER NOW
      </Link>

      <Link
        href="/snacks"
        className="
          rounded-full
          border
          border-[#78B43D]
          px-10
          py-4
          text-lg
          font-semibold
          text-white
          transition-all
          duration-300
          hover:bg-[#78B43D]
        "
      >
        VIEW OUR SNACKS
      </Link>

    </div>
  );
}