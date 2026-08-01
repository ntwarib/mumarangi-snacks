import HeroButtons from "./HeroButtons";

export default function HeroContent() {
  return (
    <div className="order-1 text-white">

      <p className="mb-5 text-3xl italic text-[#78B43D] md:text-4xl">
        Taste Rwanda.
      </p>

      <h1 className="font-[family:var(--font-bebas)] uppercase leading-[0.88]">

        <span className="block text-6xl md:text-7xl lg:text-8xl xl:text-[8.5rem]">
          SHARE
        </span>

        <span className="block text-6xl text-[#F4C21D] md:text-7xl lg:text-8xl xl:text-[8.5rem]">
          TRADITION
        </span>

      </h1>

      <p className="mt-8 max-w-[560px] text-lg leading-8 text-gray-300 md:text-xl">
       Mumarangi is a Rwandan food brand dedicated to bringing the taste of Rwanda closer to people living in Germany and throughout Europe.
Our goal is to preserve traditional Rwandan cuisine while making it simple and convenient for customers to discover, explore, and order their favorite meals.
The website serves as the digital home of Mumarangi, allowing customers to browse the menu, learn about the business, and place orders directly through WhatsApp.</p>

      <HeroButtons />

    </div>
  );
}