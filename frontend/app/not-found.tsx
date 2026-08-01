import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#061706] px-6">

      <div className="max-w-2xl text-center">

        <p className="font-serif text-4xl italic text-[#78B43D]">
          Oops...
        </p>

        <h1 className="mt-6 font-[family:var(--font-bebas)] text-8xl uppercase text-[#F4C21D]">
          404
        </h1>

        <h2 className="mt-4 font-[family:var(--font-bebas)] text-5xl uppercase text-white">
          Page Not Found
        </h2>

        <p className="mt-8 text-lg leading-8 text-gray-300">
          The page you're looking for doesn't exist or may have been moved.
          Let's get you back to some delicious Rwandan food.
        </p>

        <div className="mt-12 flex flex-wrap justify-center gap-5">

          <Link
            href="/"
            className="rounded-full bg-[#F4C21D] px-10 py-4 font-bold text-black transition hover:scale-105"
          >
            Back Home
          </Link>

          <Link
            href="/order"
            className="rounded-full border border-[#F4C21D] px-10 py-4 font-bold text-white transition hover:bg-[#F4C21D] hover:text-black"
          >
            Order Now
          </Link>

        </div>

      </div>

    </main>
  );
}