"use client";

import { useMemo, useState } from "react";

import { dishes, categories } from "@/components/order/dishes";

import OrderSearch from "@/components/order/OrderSearch";
import CategoryTabs from "@/components/order/CategoryTabs";
import MenuGrid from "@/components/order/MenuGrid";
import FoodModal from "@/components/order/FoodModal";

export default function OrderPage() {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [selected, setSelected] = useState(dishes[0]);
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {

    return dishes.filter((dish) => {

      const searchMatch =
        dish.name.toLowerCase().includes(search.toLowerCase());

      switch (category) {

        case "All":
          return searchMatch;

        case "Popular":
          return dish.popular && searchMatch;

        case "Vegetarian":
          return dish.vegetarian && searchMatch;

        case "Meals":
          return dish.category === "Main Meals" && searchMatch;

        case "Snacks":
          return dish.category === "Snacks" && searchMatch;

        case "Sides":
          return dish.category === "Sides" && searchMatch;

        case "Drinks":
          return (
            (
              dish.category === "Hot Drinks" ||
              dish.category === "Cold Drinks" ||
              dish.category === "Cocktails"
            ) &&
            searchMatch
          );

        case "Hot Drinks":
          return dish.category === "Hot Drinks" && searchMatch;

        case "Cold Drinks":
          return dish.category === "Cold Drinks" && searchMatch;

        case "Cocktails":
          return dish.category === "Cocktails" && searchMatch;

        default:
          return searchMatch;

      }

    });

  }, [category, search]);

  return (

    <main className="relative min-h-screen overflow-hidden bg-[#061706]">

      {/* Background */}

      <div className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-[#78B43D]/10 blur-[170px]" />

      <div className="absolute right-0 top-0 h-[600px] w-[600px] rounded-full bg-[#F4C21D]/10 blur-[180px]" />

      <section className="relative z-10 mx-auto max-w-7xl px-6 pt-32 pb-24">

        {/* Hero */}

        <div className="text-center">

          <p className="font-serif text-3xl italic text-[#78B43D]">
            Order Online
          </p>

          <h1 className="mt-4 font-[family:var(--font-bebas)] text-5xl uppercase text-white md:text-7xl">

            AUTHENTIC

            <br />

            <span className="text-[#F4C21D]">

              RWANDAN CUISINE

            </span>

          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-300">

            Freshly prepared Rwandan meals, snacks and drinks made
            using authentic recipes and quality ingredients.

          </p>

          <OrderSearch

            value={search}

            onChange={setSearch}

          />

        </div>

        {/* Categories */}

        <div className="mt-14">

          <CategoryTabs

            categories={categories}

            active={category}

            onChange={setCategory}

          />

        </div>

        {/* Cards */}

        <div className="mt-16">

          <MenuGrid

  dishes={filtered}

  onSelect={(dish) => {

    setSelected(dish);

    setOpen(true);

  }}

/>

        </div>

      </section>

      {/* Popup */}

      <FoodModal

        open={open}

        dish={selected}

        onClose={() => setOpen(false)}

      />

    </main>

  );

}