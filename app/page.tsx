"use client";

import * as React from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Promotions } from "@/components/sections/Promotions";
import { PopularCars } from "@/components/sections/PopularCars";
import { Reviews } from "@/components/sections/Reviews";

export default function HomePage() {
  const [searchData, setSearchData] = React.useState<{
    pickupLocation: string;
    returnLocation: string;
    pickupDate: string;
    returnDate: string;
  } | null>(null);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Header />
      <main className="flex-1">
        <Hero onSearch={setSearchData} />
        <Promotions />
        <PopularCars searchData={searchData} />
        <Reviews />
      </main>
      <Footer />
    </div>
  );
}
