"use client";

import * as React from "react";
import { CalendarRange, MapPin, Search, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

type HeroProps = {
  onSearch: (data: {
    pickupLocation: string;
    returnLocation: string;
    pickupDate: string;
    returnDate: string;
  }) => void;
};

export function Hero({ onSearch }: HeroProps) {
  const today = new Date().toISOString().slice(0, 10);
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 2);
  const minReturnDate = tomorrow.toISOString().slice(0, 10);

  const [formData, setFormData] = React.useState({
    pickupLocation: "osh-center",
    returnLocation: "osh-center",
    pickupDate: today,
    returnDate: minReturnDate,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(formData);
    const fleetSection = document.getElementById("fleet");
    if (fleetSection) {
      fleetSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden border-b border-slate-200/50 bg-gradient-to-b from-slate-50/50 to-white py-16 md:py-28 dark:border-slate-800/80 dark:from-slate-950 dark:to-slate-900/40 transition-colors duration-300"
    >
      {/* Decorative Glow Elements */}
      <div className="glow-mesh left-[-10%] top-[-10%] h-[350px] w-[350px] bg-brand-500/10 dark:bg-brand-500/5 blur-[120px]" />
      <div className="glow-mesh right-[-10%] bottom-[-10%] h-[400px] w-[400px] bg-indigo-500/10 dark:bg-indigo-500/5 blur-[150px]" />

      <div className="container relative grid gap-12 lg:grid-cols-2 lg:items-center">
        {/* Text Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-6"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50/70 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-600 dark:border-brand-500/20 dark:bg-brand-500/10 dark:text-brand-400">
            <Sparkles className="h-3.5 w-3.5 animate-pulse" aria-hidden="true" />
            Лучший прокат авто в г. Ош
          </span>

          <h1
            id="hero-title"
            className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl text-slate-950 dark:text-white"
          >
            Свобода движения — <br />
            <span className="bg-gradient-to-r from-brand-500 via-indigo-500 to-indigo-600 bg-clip-text text-transparent">
              арендуйте авто
            </span>{" "}
            за 2 минуты
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            Выбирайте из более чем 40 проверенных автомобилей: от надежных эконом-моделей до представительских седанов и подготовленных внедорожников. Бесплатная подача в аэропорт.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#fleet"
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-brand-600 to-indigo-600 px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-brand-500/15 hover:shadow-lg hover:shadow-brand-500/25 transition-all duration-200 active:scale-95"
            >
              Подобрать автомобиль
            </a>
            <a
              href="#terms"
              className="inline-flex items-center justify-center rounded-full border border-slate-200/80 bg-white/80 px-7 py-3.5 text-sm font-semibold text-slate-800 shadow-sm backdrop-blur-md hover:bg-slate-50 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              Условия проката
            </a>
          </div>
        </motion.div>

        {/* Form Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          <form
            aria-label="Удобный поиск автомобиля"
            onSubmit={handleSubmit}
            className="rounded-3xl border border-slate-200/60 bg-white/70 p-6 shadow-xl shadow-slate-950/5 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-900/50 dark:shadow-none"
          >
            <h2 className="mb-6 flex items-center gap-2.5 text-lg font-bold text-slate-900 dark:text-slate-50">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500/10 text-brand-500">
                <CalendarRange className="h-5 w-5" aria-hidden="true" />
              </span>
              Быстрый поиск
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Место получения" htmlFor="pickup-location">
                <select
                  id="pickup-location"
                  value={formData.pickupLocation}
                  onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm focus:border-brand-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:focus:border-brand-500"
                >
                  <option value="osh-center">Ош — центр</option>
                  <option value="osh-airport">Аэропорт Ош</option>
                  <option value="osh-bazaar">Ош — Жайма базар</option>
                </select>
              </Field>

              <Field label="Место возврата" htmlFor="return-location">
                <select
                  id="return-location"
                  value={formData.returnLocation}
                  onChange={(e) => setFormData({ ...formData, returnLocation: e.target.value })}
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm focus:border-brand-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:focus:border-brand-500"
                >
                  <option value="osh-center">Ош — центр</option>
                  <option value="osh-airport">Аэропорт Ош</option>
                  <option value="osh-bazaar">Ош — Жайма базар</option>
                </select>
              </Field>

              <Field label="Дата получения" htmlFor="pickup-date">
                <input
                  id="pickup-date"
                  type="date"
                  value={formData.pickupDate}
                  min={today}
                  onChange={(e) => setFormData({ ...formData, pickupDate: e.target.value })}
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm focus:border-brand-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:focus:border-brand-500"
                />
              </Field>

              <Field label="Дата возврата" htmlFor="return-date">
                <input
                  id="return-date"
                  type="date"
                  value={formData.returnDate}
                  min={formData.pickupDate}
                  onChange={(e) => setFormData({ ...formData, returnDate: e.target.value })}
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm focus:border-brand-500 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:focus:border-brand-500"
                />
              </Field>
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-brand-500/15 hover:shadow-lg hover:shadow-brand-500/25 transition-all duration-200 active:scale-95"
            >
              <Search className="h-4.5 w-4.5" aria-hidden="true" />
              Найти автомобиль
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={htmlFor} className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        {label}
      </label>
      {children}
    </div>
  );
}
