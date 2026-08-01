import { Heart } from "lucide-react";

export default function GermanyCard() {
  return (
    <div className="mt-8 flex w-fit items-center gap-5 rounded-3xl border border-[#5E8D28] bg-[#0B1808]/80 px-6 py-5 backdrop-blur-sm transition duration-300 hover:scale-[1.02]">

      {/* Germany */}
      <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#10210D] text-5xl">
        🇩🇪
      </div>

      {/* Text */}
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-gray-300">
          Made with care
        </p>

        <h3 className="text-3xl font-black uppercase text-[#F4C21D]">
          In Germany
        </h3>

        <p className="mt-2 max-w-xs text-sm text-gray-300">
          Prepared in Germany using carefully selected ingredients and authentic Rwandan recipes.
        </p>
      </div>

      <Heart className="ml-2 text-white" size={28} />
    </div>
  );
}