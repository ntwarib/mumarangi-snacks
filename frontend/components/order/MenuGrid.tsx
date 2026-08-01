"use client";

import { Dish } from "./types";
import MenuCard from "./MenuCard";

interface Props {
  dishes: Dish[];
  onSelect: (dish: Dish) => void;
}

export default function MenuGrid({
  dishes,
  onSelect,
}: Props) {

  if (dishes.length === 0) {

    return (

      <div className="flex h-[300px] items-center justify-center rounded-[28px] border border-[#234323] bg-[#0B1F0B]">

        <p className="text-xl text-gray-400">

          No meals found.

        </p>

      </div>

    );

  }

  return (

    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">

      {dishes.map((dish) => (

        <MenuCard
          key={dish.id}
          dish={dish}
          onClick={() => onSelect(dish)}
        />

      ))}

    </div>

  );

}