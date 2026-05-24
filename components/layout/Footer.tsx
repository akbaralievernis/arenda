import {
  Car,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";

const NAV_GROUPS = [
  {
    title: "Компания",
    links: [
      { href: "#about", label: "О нас" },
      { href: "#fleet", label: "Автопарк" },
      { href: "#terms", label: "Условия аренды" },
      { href: "#", label: "Блог" },
    ],
  },
  {
    title: "Помощь",
    links: [
      { href: "#contacts", label: "Контакты" },
      { href: "#", label: "Частые вопросы" },
      { href: "#", label: "Доставка авто" },
      { href: "#", label: "Партнёрам" },
    ],
  },
];

export function Footer() {
  return (
    <footer
      id="contacts"
      className="relative overflow-hidden border-t border-slate-200/60 bg-white dark:border-slate-800/60 dark:bg-slate-950 transition-colors duration-300"
    >
      {/* Glow accent */}
      <div className="glow-mesh left-1/3 bottom-0 h-64 w-64 bg-indigo-500/10 dark:bg-brand-500/5 blur-[120px]" />

      <div className="container relative py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-5">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-indigo-600 text-white shadow-md shadow-brand-500/10">
                <Car className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-xl font-bold tracking-tight">
                Osh<span className="text-brand-500">Rent</span>
              </span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Надёжная и быстрая аренда автомобилей в городе Ош с 2019 года. Круглосуточная поддержка и прозрачный договор.
            </p>
            <ul className="flex gap-2 pt-2">
              <SocialLink href="#" label="Instagram" icon={Instagram} />
              <SocialLink href="#" label="Facebook" icon={Facebook} />
              <SocialLink href="#" label="Telegram" icon={Send} />
            </ul>
          </div>

          {NAV_GROUPS.map((group) => (
            <nav key={group.title} aria-label={group.title} className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                {group.title}
              </h3>
              <ul className="space-y-3 text-sm font-semibold text-slate-600 dark:text-slate-400">
                {group.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="hover:text-brand-500 transition-colors duration-200">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <address className="not-italic space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Контакты
            </h3>
            <ul className="space-y-3 text-sm font-semibold text-slate-600 dark:text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4.5 w-4.5 flex-none text-brand-500" aria-hidden="true" />
                <span>г. Ош, ул. Курманжан Датки, 123</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4.5 w-4.5 flex-none text-brand-500" aria-hidden="true" />
                <a href="tel:+996555000000" className="hover:text-brand-500 transition-colors duration-200">
                  +996 (555) 00-00-00
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4.5 w-4.5 flex-none text-brand-500" aria-hidden="true" />
                <a href="mailto:info@oshrent.kg" className="hover:text-brand-500 transition-colors duration-200">
                  info@oshrent.kg
                </a>
              </li>
            </ul>
          </address>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-slate-200/50 pt-8 text-xs font-medium text-slate-500 sm:flex-row sm:items-center dark:border-slate-800/80">
          <p>© {new Date().getFullYear()} OshRent. Все права защищены.</p>
          <ul className="flex gap-5">
            <li><a href="#" className="hover:text-brand-500 transition-colors">Политика конфиденциальности</a></li>
            <li><a href="#" className="hover:text-brand-500 transition-colors">Публичная оферта</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  href,
  label,
  icon: Icon,
}: {
  href: string;
  label: string;
  icon: typeof Instagram;
}) {
  return (
    <li>
      <a
        href={href}
        aria-label={label}
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/60 bg-white text-slate-600 transition-all hover:border-brand-500 hover:bg-brand-500 hover:text-white dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-brand-500 dark:hover:bg-brand-500 dark:hover:text-white"
      >
        <Icon className="h-4 w-4" aria-hidden="true" />
      </a>
    </li>
  );
}
