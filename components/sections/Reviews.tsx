"use client";

import { Quote, Star, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

type Review = {
  name: string;
  city: string;
  text: string;
  rating: number;
};

const REVIEWS: Review[] = [
  {
    name: "Айбек Т.",
    city: "Ош",
    text: "Брал Camry на 5 дней — машина чистая, без нареканий. Подача в аэропорту вовремя, оформление договора за 10 минут. Рекомендую ребятам!",
    rating: 5,
  },
  {
    name: "Назгуль А.",
    city: "Бишкек",
    text: "Ездили всей семьёй на Prado на Памир. Спасибо за надежность — авто не подвело ни разу. Цена честная, без скрытых переплат.",
    rating: 5,
  },
  {
    name: "Марат К.",
    city: "Ош",
    text: "Отличный сервис, ребята на связи круглосуточно. Один раз возник вопрос по страховке — решили в течение 5 минут по WhatsApp.",
    rating: 5,
  },
];

export function Reviews() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="relative overflow-hidden border-b border-slate-200/50 bg-slate-50 py-20 dark:border-slate-800/80 dark:bg-slate-900/10 transition-colors duration-300"
    >
      {/* Ambient background glow */}
      <div className="glow-mesh left-1/3 bottom-[-5%] h-[300px] w-[300px] bg-brand-500/5 blur-[120px]" />

      <div className="container relative">
        <div className="mb-12 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-500">
            <MessageSquare className="h-4 w-4" />
            Нам доверяют
          </span>
          <h2 id="reviews-title" className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl text-slate-950 dark:text-white">
            Отзывы наших клиентов
          </h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 font-semibold">
            Более 1,200 счастливых клиентов с 2019 года. Средняя оценка сервиса — 4.9 из 5.
          </p>
        </div>

        {/* Swipeable slider on mobile / grid on desktop */}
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
          className="flex gap-6 overflow-x-auto px-4 pb-6 snap-x snap-mandatory scrollbar-none md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0"
          style={{ scrollbarWidth: "none" }} // Firefox hide scrollbar
        >
          {REVIEWS.map((r, idx) => (
            <motion.li
              key={r.name}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
              }}
              className="relative flex min-w-[85vw] sm:min-w-[50vw] md:min-w-0 snap-center flex-col rounded-3xl border border-slate-200/50 bg-white p-6 shadow-md shadow-slate-950/5 dark:border-slate-800/80 dark:bg-slate-900/30 dark:shadow-none"
            >
              <Quote
                className="absolute right-6 top-6 h-8 w-8 text-brand-100 dark:text-brand-700/20"
                aria-hidden="true"
              />
              <StarRating rating={r.rating} />
              
              <p className="mt-5 flex-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300 font-medium italic">
                «{r.text}»
              </p>

              <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-indigo-600 text-sm font-bold text-white shadow-md">
                  {r.name.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-50">{r.name}</p>
                  <p className="text-xs font-semibold text-slate-400">г. {r.city}</p>
                </div>
              </div>
            </motion.li>
          ))}
        </motion.ul>

        {/* Mobile Swipe Guidance */}
        <div className="flex justify-center items-center gap-2 mt-4 md:hidden text-xxs font-bold text-slate-400 uppercase tracking-widest">
          <span>Свайп для просмотра</span>
          <span className="animate-ping h-1.5 w-1.5 rounded-full bg-brand-500" />
        </div>
      </div>
    </section>
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div
      className="flex items-center gap-1"
      role="img"
      aria-label={`Оценка ${rating} из 5`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4.5 w-4.5 ${
            i < rating ? "fill-amber-400 text-amber-400" : "text-slate-200 dark:text-slate-800"
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}
