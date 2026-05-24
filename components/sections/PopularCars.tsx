"use client";

import * as React from "react";
import Image from "next/image";
import { Fuel, Settings2, Users, Shield, Sparkles, Award } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { BookingModal } from "./BookingModal";

type Car = {
  id: string;
  name: string;
  image: string;
  pricePerDay: number;
  seats: number;
  transmission: "АКПП" | "МКПП";
  fuel: "Бензин" | "Дизель" | "Гибрид";
  className: "Эконом" | "Стандарт" | "Бизнес" | "Внедорожник";
};

const CARS: Car[] = [
  {
    id: "camry",
    name: "Toyota Camry 70",
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&q=80&auto=format&fit=crop",
    pricePerDay: 3500,
    seats: 5,
    transmission: "АКПП",
    fuel: "Бензин",
    className: "Бизнес",
  },
  {
    id: "lc-prado",
    name: "Toyota Land Cruiser Prado",
    image: "https://images.unsplash.com/photo-1611016186353-9af58c69a533?w=800&q=80&auto=format&fit=crop",
    pricePerDay: 6500,
    seats: 7,
    transmission: "АКПП",
    fuel: "Дизель",
    className: "Внедорожник",
  },
  {
    id: "kia-k5",
    name: "Kia K5 Premium",
    image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&q=80&auto=format&fit=crop",
    pricePerDay: 3300,
    seats: 5,
    transmission: "АКПП",
    fuel: "Бензин",
    className: "Бизнес",
  },
  {
    id: "lexus-gx",
    name: "Lexus GX 470",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80&auto=format&fit=crop",
    pricePerDay: 5800,
    seats: 5,
    transmission: "АКПП",
    fuel: "Бензин",
    className: "Внедорожник",
  },
  {
    id: "honda-fit",
    name: "Honda Fit Hybrid",
    image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&q=80&auto=format&fit=crop",
    pricePerDay: 1800,
    seats: 5,
    transmission: "АКПП",
    fuel: "Гибрид",
    className: "Эконом",
  },
  {
    id: "hyundai-accent",
    name: "Hyundai Accent",
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&q=80&auto=format&fit=crop",
    pricePerDay: 2200,
    seats: 5,
    transmission: "АКПП",
    fuel: "Бензин",
    className: "Стандарт",
  },
  {
    id: "hyundai-elantra",
    name: "Hyundai Elantra",
    image: "https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=800&q=80&auto=format&fit=crop",
    pricePerDay: 2400,
    seats: 5,
    transmission: "АКПП",
    fuel: "Бензин",
    className: "Стандарт",
  },
  {
    id: "chevrolet-cobalt",
    name: "Chevrolet Cobalt",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80&auto=format&fit=crop",
    pricePerDay: 1900,
    seats: 5,
    transmission: "МКПП",
    fuel: "Бензин",
    className: "Эконом",
  },
];

const CATEGORIES = ["Все", "Эконом", "Стандарт", "Бизнес", "Внедорожник"] as const;

type PopularCarsProps = {
  searchData?: {
    pickupLocation: string;
    returnLocation: string;
    pickupDate: string;
    returnDate: string;
  } | null;
};

export function PopularCars({ searchData }: PopularCarsProps) {
  const [selectedCategory, setSelectedCategory] = React.useState<string>("Все");
  const [selectedCar, setSelectedCar] = React.useState<Car | null>(null);

  const filteredCars = CARS.filter(
    (car) => selectedCategory === "Все" || car.className === selectedCategory
  );

  const priceFormatter = new Intl.NumberFormat("ru-RU");

  return (
    <section
      id="fleet"
      aria-labelledby="fleet-title"
      className="relative border-b border-slate-200/50 py-20 dark:border-slate-800/80 dark:bg-slate-950 transition-colors duration-300"
    >
      {/* Decorative Glow sphere */}
      <div className="glow-mesh left-1/4 top-1/3 h-[380px] w-[380px] bg-brand-500/5 blur-[120px]" />

      <div className="container relative">
        {/* Fleet Header */}
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-500">
              <Award className="h-4 w-4" />
              Наш автопарк
            </span>
            <h2 id="fleet-title" className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl text-slate-950 dark:text-white">
              Популярные автомобили
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Все наши автомобили регулярно проходят полное техническое обслуживание.
            </p>
          </div>

          {/* Filtering tabs */}
          <div className="flex flex-wrap gap-2 rounded-2xl bg-slate-100 p-1.5 dark:bg-slate-900/60 w-fit backdrop-blur-md">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? "bg-white text-slate-950 shadow-md shadow-slate-900/5 dark:bg-slate-950 dark:text-white"
                    : "text-slate-600 hover:bg-white/40 dark:text-slate-400 dark:hover:bg-slate-900/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Cars Grid */}
        <motion.ul
          layout
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredCars.map((car) => (
              <motion.li
                layout
                key={car.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                transition={{ type: "spring", damping: 20, stiffness: 200 }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/50 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-brand-500/5 dark:border-slate-800/80 dark:bg-slate-900/40 dark:hover:bg-slate-900/80 dark:hover:border-slate-700 dark:hover:shadow-none"
              >
                {/* Car Image with Badge */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-950">
                  <Image
                    src={car.image}
                    alt={`Автомобиль ${car.name} в аренду`}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full border border-slate-200/50 bg-white/90 px-3 py-1 text-xs font-bold text-slate-800 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80 dark:text-slate-200">
                    {car.className}
                  </span>
                </div>

                {/* Specs and details */}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-base font-bold text-slate-950 dark:text-slate-50">{car.name}</h3>

                  <dl className="mt-4 grid grid-cols-2 gap-y-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <Spec icon={Users} label={`${car.seats} мест`} />
                    <Spec icon={Settings2} label={car.transmission} />
                    <Spec icon={Fuel} label={car.fuel} />
                    <Spec icon={Shield} label="КАСКО включено" />
                  </dl>

                  {/* Price and Booking trigger */}
                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                    <div>
                      <p className="text-xxs font-bold uppercase tracking-wider text-slate-400">от</p>
                      <p className="text-lg font-extrabold text-slate-950 dark:text-slate-50">
                        {priceFormatter.format(car.pricePerDay)}{" "}
                        <span className="text-xs font-semibold text-slate-500">сом/сут</span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedCar(car)}
                      className="inline-flex h-9 items-center justify-center rounded-full bg-gradient-to-r from-brand-600 to-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-brand-500/10 hover:shadow-lg hover:shadow-brand-500/20 active:scale-95 transition-all duration-200"
                    >
                      Забронировать
                    </button>
                  </div>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      {/* Booking Modal */}
      <BookingModal
        isOpen={!!selectedCar}
        onClose={() => setSelectedCar(null)}
        car={selectedCar}
        searchData={searchData || undefined}
      />
    </section>
  );
}

function Spec({
  icon: Icon,
  label,
}: {
  icon: typeof Users;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <Icon className="h-4 w-4 text-slate-400" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
