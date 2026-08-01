export default function AuthenticBadge() {
  return (
    <div className="absolute right-2 top-8 flex h-32 w-32 flex-col items-center justify-center rounded-full border-4 border-[#F4C21D] bg-gradient-to-br from-[#FFD95A] via-[#D7A000] to-[#9A6B00] shadow-2xl">

      <span className="text-2xl">★</span>

      <p className="text-[10px] font-bold tracking-[0.3em] text-black">
        100%
      </p>

      <h3 className="text-base font-black uppercase text-black">
        Authentic
      </h3>

      <p className="text-[10px] font-bold uppercase tracking-widest text-black">
        Rwandan
      </p>

    </div>
  );
}