import Image from "next/image";
import AuthenticBadge from "./AuthenticBadge";

export default function HeroImage() {
  return (
    <div className="relative order-2 flex justify-center lg:justify-end">

      <div className="absolute bottom-8 h-16 w-[70%] rounded-full bg-black/30 blur-3xl" />

      <Image
        src="/images/hero/basket.png"
        alt="Traditional Rwandan Snacks"
        width={1200}
        height={1200}
        priority
        className="
          w-full
          max-w-[650px]
          lg:max-w-[850px]
          xl:max-w-[930px]
          object-contain
          brightness-95
          contrast-110
          drop-shadow-[0_50px_90px_rgba(0,0,0,.6)]
          animate-[float_6s_ease-in-out_infinite]
        "
      />

      <AuthenticBadge />

    </div>
  );
}