import {
  Leaf,
  MapPinned,
  Truck,
  HeartHandshake,
} from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "Handmade",
    description: "Prepared fresh with care",
  },
  {
    icon: MapPinned,
    title: "Authentic",
    description: "Traditional Rwandan recipes",
  },
  {
    icon: Truck,
    title: "Delivery",
    description: "Across Germany",
  },
  {
    icon: HeartHandshake,
    title: "Made with Love",
    description: "Family tradition",
  },
];

export default function FeatureBar() {
  return (
    <section className="bg-[#0B220B] border-y border-[#184118]">
      <div className="mx-auto max-w-7xl px-6 py-10">

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group flex items-center gap-5 rounded-2xl p-4 transition-all duration-300 hover:bg-[#143214]"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F4C21D]/10 group-hover:bg-[#F4C21D] transition-all">
                  <Icon
                    className="h-8 w-8 text-[#F4C21D] group-hover:text-black"
                  />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {feature.title}
                  </h3>

                  <p className="text-sm text-gray-400">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}