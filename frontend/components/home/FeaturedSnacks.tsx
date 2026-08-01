import Image from "next/image";
import Link from "next/link";

const snacks = [
  {
    name: "Sambusa",
    image: "/images/products/sambusa.png",
    description:
      "Golden crispy pastry filled with delicious seasoned ingredients.",
    price: "From €0.99",
  },
  {
    name: "Amandazi",
    image: "/images/products/amandazi.png",
    description:
      "Soft, fluffy traditional Rwandan doughnuts made fresh every day.",
    price: "From €0.59",
  },
  {
    name: "Chapati",
    image: "/images/products/chapati.png",
    description:
      "Fresh handmade flatbread prepared using authentic family recipes.",
    price: "From €0.45",
  },
];

export default function FeaturedSnacks() {
  return (
    <section className="bg-[#081C08] py-28">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">

          <p className="font-semibold uppercase tracking-[0.35em] text-[#F4C21D]">
            OUR SPECIALTIES
          </p>

          <h2 className="mt-4 font-[family:var(--font-bebas)] text-6xl text-white">
            Taste Our Best Sellers
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-gray-400">
            Discover the authentic flavours of Rwanda, freshly prepared in Germany
            with traditional recipes and premium ingredients.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {snacks.map((snack) => (

            <div
              key={snack.name}
              className="group overflow-hidden rounded-3xl border border-[#1F3E1F] bg-[#0E220E] transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >

              <div className="relative flex h-80 items-center justify-center overflow-hidden rounded-t-3xl bg-gradient-to-b from-[#173617] to-[#0B220B] p-8">

                <Image
                  src={snack.image}
                  alt={snack.name}
                  width={320}
                  height={320}
                  className="
                    max-h-[260px]
                    w-auto
                    object-contain
                    drop-shadow-[0_25px_35px_rgba(0,0,0,0.45)]
                    transition-transform
                    duration-500
                    group-hover:scale-105
                  "
                />

              </div>

              <div className="p-8">

                <p className="text-[#F4C21D]">
                  ★★★★★
                </p>

                <h3 className="mt-3 text-3xl font-bold text-white">
                  {snack.name}
                </h3>

                <p className="mt-4 text-gray-400">
                  {snack.description}
                </p>

                <div className="mt-8 flex items-center justify-between">

                  <span className="text-2xl font-bold text-[#F4C21D]">
                    {snack.price}
                  </span>

                  <Link
                    href="/order"
                    className="rounded-full bg-[#F4C21D] px-6 py-3 font-semibold text-black transition hover:scale-105"
                  >
                    Order Now
                  </Link>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}