import Link from "next/link";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-[#234323] bg-[#061506]">

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-4">

        {/* Brand */}

        <div>

          <h2 className="font-[family:var(--font-bebas)] text-4xl text-white">
            MUMARANGI
          </h2>

          <p className="mt-4 leading-7 text-gray-400">
            Authentic Rwandan snacks and homemade meals prepared with
            tradition, passion and quality ingredients.
          </p>

        </div>

        {/* Navigation */}

        <div>

          <h3 className="mb-5 text-lg font-semibold text-white">
            Navigation
          </h3>

          <div className="space-y-3">

            <Link
              href="/"
              className="block text-gray-400 transition hover:text-[#F4C21D]"
            >
              Home
            </Link>

            <Link
              href="/about"
              className="block text-gray-400 transition hover:text-[#F4C21D]"
            >
              About
            </Link>

            <Link
              href="/snacks"
              className="block text-gray-400 transition hover:text-[#F4C21D]"
            >
              Snacks
            </Link>

            <Link
              href="/order"
              className="block text-gray-400 transition hover:text-[#F4C21D]"
            >
              Order
            </Link>

            <Link
              href="/contact"
              className="block text-gray-400 transition hover:text-[#F4C21D]"
            >
              Contact
            </Link>

          </div>

        </div>

        {/* Contact */}

        <div>

          <h3 className="mb-5 text-lg font-semibold text-white">
            Contact
          </h3>

          <p className="text-gray-400">
            Germany
          </p>

          <a
            href="mailto:info@mumarangisnacks.com"
            className="mt-2 block text-gray-400 transition hover:text-[#F4C21D]"
          >
            info@mumarangisnacks.com
          </a>

          <a
            href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block text-gray-400 transition hover:text-[#F4C21D]"
          >
            WhatsApp
          </a>

        </div>

        {/* Follow */}

        <div>

          <h3 className="mb-5 text-lg font-semibold text-white">
            Follow Us
          </h3>

          <div className="flex gap-5">

            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebookF className="text-2xl text-gray-400 transition hover:text-[#F4C21D]" />
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram className="text-2xl text-gray-400 transition hover:text-[#F4C21D]" />
            </a>

            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp className="text-2xl text-gray-400 transition hover:text-[#F4C21D]" />
            </a>

          </div>

          <div className="mt-8 space-y-2">

            <Link
              href="/privacy-policy"
              className="block text-gray-400 transition hover:text-[#F4C21D]"
            >
              Privacy Policy
            </Link>

            <Link
              href="/impressum"
              className="block text-gray-400 transition hover:text-[#F4C21D]"
            >
              Impressum
            </Link>

          </div>

        </div>

      </div>

      <div className="border-t border-[#1E3A1E] py-6 text-center text-sm text-gray-500">

        © {new Date().getFullYear()} Mumarangi Snacks. All Rights Reserved.

      </div>

    </footer>
  );
}