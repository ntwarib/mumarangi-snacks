import Link from "next/link";

interface OrderButtonProps {
  text?: string;
}

export default function OrderButton({
  text = "ORDER NOW",
}: OrderButtonProps) {
  return (
    <Link
      href="/order"
      className="
        inline-flex
        items-center
        justify-center
        rounded-full
        bg-[#F4C21D]
        px-7
        py-3
        font-bold
        text-black
        transition
        duration-300
        hover:scale-105
        hover:bg-yellow-300
      "
    >
      {text}
    </Link>
  );
}