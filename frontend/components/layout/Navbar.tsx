"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";

import { navigation } from "@/lib/navigation";
import Container from "@/components/ui/Container";
import OrderButton from "@/components/ui/OrderButton";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-[9999] border-b border-white/10 bg-[#061706]/80 backdrop-blur-xl">
      <Container className="flex h-20 items-center justify-between">

        {/* Logo */}
        <Link href="/" onClick={() => setOpen(false)}>
          <Image
            src="/images/logo.png"
            alt="Mumarangi Snacks"
            width={220}
            height={60}
            priority
            className="h-auto w-[170px] md:w-[200px]"
          />
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden items-center gap-10 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="font-semibold uppercase tracking-wide text-white transition hover:text-[#F4C21D]"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Desktop Right */}
        <div className="hidden items-center gap-5 lg:flex">
          <Link
  href="https://facebook.com"
  target="_blank"
  aria-label="Facebook"
>
  <FaFacebookF className="text-white transition hover:text-[#F4C21D]" />
</Link>

<Link
  href="https://instagram.com"
  target="_blank"
  aria-label="Instagram"
>
  <FaInstagram className="text-white transition hover:text-[#F4C21D]" />
</Link>

<Link
  href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`}
  target="_blank"
  aria-label="WhatsApp"
>
  <FaWhatsapp className="text-white transition hover:text-[#F4C21D]" />
</Link>
          <OrderButton />
        </div>

        {/* Mobile Button */}
      <button
  onClick={() => setOpen((prev) => !prev)}
  className="lg:hidden text-white"
>
  {open ? <X size={32} /> : <Menu size={32} />}
</button>
      </Container>

      {/* Mobile Menu */}
      {open && (
  <div className="absolute left-0 top-full z-[9999] w-full border-t border-white/10 bg-[#061706] lg:hidden">
          <nav className="flex flex-col px-6 py-6">

            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/10 py-4 text-lg font-semibold text-white hover:text-[#F4C21D]"
              >
                {item.name}
              </Link>
            ))}

            <div className="mt-6 flex gap-6 text-2xl text-white">
              <FaFacebookF />
              <FaInstagram />
              <FaWhatsapp />
            </div>

            <div className="mt-6">
              <OrderButton />
            </div>

          </nav>
        </div>
      )}
    </header>
  );
}