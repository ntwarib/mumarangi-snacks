const testimonials = [
  {
    name: "Jean Claude",
    location: "Koblenz",
    text: "The Sambusa reminded me of home. Crispy, fresh and full of authentic flavor. Highly recommended!",
  },
  {
    name: "Grace",
    location: "Frankfurt",
    text: "The Amandazi were incredibly soft and delicious. You can really taste the quality and care.",
  },
  {
    name: "Eric",
    location: "Mainz",
    text: "Finally authentic Rwandan snacks in Germany. Excellent service and amazing food.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-[#0B1F0B] py-28">
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">

          <p className="font-semibold uppercase tracking-[0.35em] text-[#F4C21D]">
            TESTIMONIALS
          </p>

          <h2 className="mt-5 font-[family:var(--font-bebas)] text-6xl text-white">
            Loved By Our Customers
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400">
            Nothing makes us happier than bringing the taste of Rwanda
            to our customers across Germany.
          </p>

        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">

          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-3xl border border-[#214021] bg-[#102610] p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#F4C21D]/40"
            >

              <div className="mb-6 flex text-[#F4C21D] text-2xl">
                ★★★★★
              </div>

              <p className="leading-8 text-gray-300">
                "{item.text}"
              </p>

              <div className="mt-8">

                <h4 className="font-semibold text-white">
                  {item.name}
                </h4>

                <p className="text-sm text-gray-500">
                  {item.location}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}