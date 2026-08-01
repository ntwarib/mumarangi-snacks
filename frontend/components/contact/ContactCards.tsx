import {
  MessageCircle,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

export default function ContactCards() {
  return (
    <section id="contact-cards" className="mt-4">

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        {/* WhatsApp */}

        <a
          href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group rounded-[28px] border border-[#234323] bg-[#0B1F0B] p-8 transition duration-300 hover:-translate-y-2 hover:border-[#F4C21D]"
        >

          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#2BB741] text-white">

            <MessageCircle size={40} />

          </div>

          <h3 className="mt-8 font-[family:var(--font-bebas)] text-4xl uppercase text-white">
            WhatsApp
          </h3>

          <p className="mt-3 leading-7 text-gray-300">
            The fastest way to order or ask us a question.
          </p>

          <div className="mt-8 inline-flex rounded-full bg-[#2BB741] px-6 py-3 font-bold text-white">

            Chat on WhatsApp

          </div>

        </a>

        {/* Phone */}

        <a
          href={`tel:${process.env.NEXT_PUBLIC_PHONE}`}
          className="group rounded-[28px] border border-[#234323] bg-[#0B1F0B] p-8 transition duration-300 hover:-translate-y-2 hover:border-[#F4C21D]"
        >

          <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#F4C21D] text-[#F4C21D]">

            <Phone size={38} />

          </div>

          <h3 className="mt-8 font-[family:var(--font-bebas)] text-4xl uppercase text-white">
            Phone
          </h3>

          <p className="mt-3 leading-7 text-gray-300">
            Call us directly during business hours.
          </p>

          <p className="mt-8 font-bold text-[#F4C21D]">

            {process.env.NEXT_PUBLIC_PHONE}

          </p>

        </a>

        {/* Email */}

        <a
          href={`mailto:${process.env.NEXT_PUBLIC_EMAIL}`}
          className="group rounded-[28px] border border-[#234323] bg-[#0B1F0B] p-8 transition duration-300 hover:-translate-y-2 hover:border-[#F4C21D]"
        >

          <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#F4C21D] text-[#F4C21D]">

            <Mail size={38} />

          </div>

          <h3 className="mt-8 font-[family:var(--font-bebas)] text-4xl uppercase text-white">
            Email
          </h3>

          <p className="mt-3 leading-7 text-gray-300">
            Send us your inquiry anytime.
          </p>

          <p className="mt-8 break-all font-bold text-[#F4C21D]">

            {process.env.NEXT_PUBLIC_EMAIL}

          </p>

        </a>

        {/* Location */}

        <div className="group rounded-[28px] border border-[#234323] bg-[#0B1F0B] p-8 transition duration-300 hover:-translate-y-2 hover:border-[#F4C21D]">

          <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#F4C21D] text-[#F4C21D]">

            <MapPin size={38} />

          </div>

          <h3 className="mt-8 font-[family:var(--font-bebas)] text-4xl uppercase text-white">
            Location
          </h3>

          <p className="mt-3 leading-7 text-gray-300">
            Proudly preparing authentic Rwandan snacks in Germany.
          </p>

          <p className="mt-8 font-bold text-[#F4C21D]">
            Germany 🇩🇪
          </p>

        </div>

      </div>

    </section>
  );
}