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
        Mumarangi Snacks brings the authentic taste of Rwanda to Germany by preparing the traditional foods and snacks you know and love. From Amandazi, Sambusa, and Chapati to the most popular homemade dishes found across Rwanda, we prepare them fresh at your request using authentic recipes, quality ingredients, and genuine Rwandan hospitality. Whether you're craving a favorite from home or introducing friends to Rwanda's rich cuisine, we're here to make it for you.
      </p>

      <HeroButtons />

    </div>
  );
}