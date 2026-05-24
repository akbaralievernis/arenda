"use client";

import * as React from "react";
import Link from "next/link";
import { Car, Menu, User, X } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { href: "#", label: "Главная" },
  { href: "#fleet", label: "Автопарк" },
  { href: "#terms", label: "Условия" },
  { href: "#about", label: "О нас" },
  { href: "#contacts", label: "Контакты" },
];

export function Header() {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-slate-200/50 bg-white/75 py-3 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/70"
            : "border-b border-transparent bg-transparent py-5"
        }`}
      >
        <div className="container flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 group" aria-label="OshRent — главная">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-indigo-600 text-white shadow-md shadow-brand-500/10 group-hover:scale-105 transition-transform duration-200">
              <Car className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-xl font-extrabold tracking-tight">
              Osh<span className="text-brand-500 bg-gradient-to-r from-brand-500 to-indigo-500 bg-clip-text text-transparent">Rent</span>
            </span>
          </Link>

          <nav aria-label="Основная навигация" className="hidden lg:block">
            <ul className="flex items-center gap-8 text-sm font-semibold text-slate-600 dark:text-slate-300">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="relative py-2 transition-colors hover:text-brand-500 dark:hover:text-brand-400 group"
                  >
                    {link.label}
                    <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-brand-500 transition-all duration-300 group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <LanguageToggle />
            </div>
            <ThemeToggle />
            <button
              type="button"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-500/10 hover:shadow-lg hover:shadow-brand-500/25 transition-all duration-200 active:scale-95"
            >
              <User className="h-4 w-4" aria-hidden="true" />
              Личный кабинет
            </button>
            <button
              type="button"
              aria-label="Открыть меню"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/60 bg-white/50 text-slate-700 backdrop-blur-md transition-all hover:bg-slate-50 lg:hidden dark:border-slate-800/80 dark:bg-slate-900/50 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out mobile menu using Framer Motion */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-30 bg-slate-950/40 backdrop-blur-sm lg:hidden"
            />

            {/* Slide-in panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed bottom-0 right-0 top-0 z-40 w-full max-w-xs border-l border-slate-200/50 bg-white/95 p-6 shadow-2xl backdrop-blur-xl lg:hidden dark:border-slate-800/80 dark:bg-slate-950/95"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="text-lg font-bold tracking-tight">Osh<span className="text-brand-500">Rent</span></span>
                <button
                  type="button"
                  aria-label="Закрыть меню"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-700 dark:border-slate-800 dark:text-slate-300"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav aria-label="Мобильная навигация">
                <ul className="flex flex-col gap-2 font-medium">
                  {NAV_LINKS.map((link, idx) => (
                    <motion.li
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      key={link.label}
                    >
                      <a
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className="block rounded-xl px-4 py-3 text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900"
                      >
                        {link.label}
                      </a>
                    </motion.li>
                  ))}
                  <li className="flex flex-col gap-4 border-t border-slate-100 pt-6 mt-4 dark:border-slate-800">
                    <div className="flex items-center justify-between px-4">
                      <span className="text-sm font-semibold text-slate-500">Язык</span>
                      <LanguageToggle />
                    </div>
                    <button
                      type="button"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-600 to-indigo-600 py-3 text-sm font-semibold text-white shadow-md"
                    >
                      <User className="h-4 w-4" aria-hidden="true" />
                      Личный кабинет
                    </button>
                  </li>
                </ul>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
