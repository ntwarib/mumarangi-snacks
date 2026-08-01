"use client";

interface Props {
  categories: string[];
  active: string;
  onChange: (category: string) => void;
}

export default function CategoryTabs({
  categories,
  active,
  onChange,
}: Props) {
  return (

    <div className="flex gap-3 overflow-x-auto pb-3 scrollbar-hide">

      {categories.map((category) => (

        <button
          key={category}
          onClick={() => onChange(category)}
          className={`whitespace-nowrap rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-wide transition-all duration-300 ${
            active === category
              ? "bg-[#F4C21D] text-black shadow-[0_10px_30px_rgba(244,194,29,.35)]"
              : "border border-[#234323] bg-[#102610] text-white hover:border-[#F4C21D] hover:bg-[#163216]"
          }`}
        >
          {category}
        </button>

      ))}

    </div>

  );
}