"use client";

import { CalendarDays, Percent, ShieldCheck, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

type Promo = {
  icon: LucideIcon;
  title: string;
  description: string;
  badge: string;
  accent: string;
  badgeStyle: string;
  iconBg: string;
};

const PROMOS: Promo[] = [
  {
    icon: Percent,
    title: "−15% на аренду от 3 дней",
    description: "Чем дольше срок — тем выгоднее цена. Скидка применяется автоматически при бронировании.",
    badge: "Хит",
    accent: "from-brand-500/10 via-brand-500/0 to-brand-500/0",
    badgeStyle: "bg-brand-500/10 text-brand-600 dark:bg-brand-500/20 dark:text-brand-300 border-brand-500/20",
    iconBg: "bg-gradient-to-br from-brand-500 to-indigo-600 shadow-brand-500/25 shadow-md",
  },
  {
    icon: CalendarDays,
    title: "Бесплатный 7-й день",
    description: "Арендуйте автомобиль на 6 дней — седьмой день получайте абсолютно в подарок.",
    badge: "Новинка",
    accent: "from-emerald-500/10 via-emerald-500/0 to-emerald-500/0",
    badgeStyle: "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300 border-emerald-500/20",
    iconBg: "bg-gradient-to-br from-emerald-500 to-teal-500 shadow-emerald-500/25 shadow-md",
  },
  {
    icon: ShieldCheck,
    title: "Страховка в подарок",
    description: "Полное КАСКО страхование включено в стоимость проката автомобиля от 5 дней.",
    badge: "Рекомендуем",
    accent: "from-amber-500/10 via-amber-500/0 to-amber-500/0",
    badgeStyle: "bg-amber-500/10 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300 border-amber-500/20",
    iconBg: "bg-gradient-to-br from-amber-500 to-orange-500 shadow-amber-500/25 shadow-md",
  },
];

export function Promotions() {
  return (
    <section
      id="promotions"
      aria-labelledby="promo-title"
      className="relative overflow-hidden border-b border-slate-200/50 bg-white py-16 dark:border-slate-800/60 dark:bg-slate-950 transition-colors duration-300"
    >
      {/* Background glow ball */}
      <div className="glow-mesh right-[5%] top-1/4 h-[300px] w-[300px] bg-brand-500/5 blur-[100px]" />

      <div className="container relative">
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-500">
              <Sparkles className="h-4 w-4 text-brand-500" aria-hidden="true" />
              Специальные предложения
            </span>
            <h2 id="promo-title" className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl text-slate-950 dark:text-white">
              Акции и бонусы
            </h2>
          </div>
          <a
            href="#fleet"
            className="text-sm font-bold text-brand-500 hover:text-brand-600 transition-colors flex items-center gap-1"
          >
            Смотреть весь автопарк
            <span className="text-xs">→</span>
          </a>
        </div>

        <motion.ul
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.15 }
            }
          }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {PROMOS.map((p) => (
            <motion.li
              key={p.title}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
              }}
              className="group relative overflow-hidden rounded-3xl border border-slate-200/50 bg-slate-50/50 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:bg-white hover:border-slate-300 hover:shadow-xl hover:shadow-brand-500/5 dark:border-slate-800/80 dark:bg-slate-900/40 dark:hover:bg-slate-900/80 dark:hover:border-slate-700 dark:hover:shadow-none"
            >
              {/* Back gradient */}
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${p.accent}`}
                aria-hidden="true"
              />
              <div className="relative space-y-6">
                <div className="flex items-center justify-between">
                  <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl text-white ${p.iconBg}`}>
                    <p.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className={`rounded-full border px-3 py-1 text-xs font-bold ${p.badgeStyle}`}>
                    {p.badge}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-950 dark:text-slate-50">{p.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed dark:text-slate-400">{p.description}</p>
                </div>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
