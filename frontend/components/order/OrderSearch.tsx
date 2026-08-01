"use client";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function OrderSearch({
  value,
  onChange,
}: Props) {
  return (
    <div className="relative mt-10 w-full max-w-2xl">

      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search meals, snacks or drinks..."
        className="w-full rounded-full border border-[#234323] bg-[#102610] px-7 py-5 pr-16 text-white placeholder:text-gray-400 outline-none transition-all focus:border-[#F4C21D]"
      />

      <button
        className="absolute right-2 top-2 flex h-12 w-12 items-center justify-center rounded-full bg-[#F4C21D] text-black font-bold"
      >
        🔍
      </button>

    </div>
  );
}