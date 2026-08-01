import {
  Leaf,
  ShieldCheck,
  Truck,
  HeartHandshake,
} from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "Fresh Ingredients",
    text: "Prepared with carefully selected quality ingredients every day.",
  },
  {
    icon: ShieldCheck,
    title: "Authentic Recipes",
    text: "Traditional Rwandan recipes passed down through generations.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    text: "Freshly prepared snacks delivered quickly across Germany.",
  },
  {
    icon: HeartHandshake,
    title: "Made with Passion",
    text: "Every snack is handmade with love and attention to detail.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#081908] py-28">
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">

          <p className="uppercase tracking-[0.35em] text-[#F4C21D] font-semibold">
            WHY CHOOSE US
          </p>

          <h2 className="mt-5 font-[family:var(--font-bebas)] text-6xl text-white">
            Authentic Taste, Premium Quality
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-400">
            We combine authentic Rwandan recipes with carefully selected
            ingredients to deliver unforgettable flavors.
          </p>

        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {features.map((item) => (
            <div
              key={item.title}
              className="group rounded-3xl border border-[#234323] bg-[#102610] p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#F4C21D]/40 hover:shadow-2xl"
            >
              <item.icon
                className="h-12 w-12 text-[#F4C21D] transition group-hover:scale-110"
              />

              <h3 className="mt-8 text-2xl font-semibold text-white">
                {item.title}
              </h3>

              <p className="mt-4 leading-8 text-gray-400">
                {item.text}
              </p>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
}