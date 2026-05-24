"use client";

import * as React from "react";
import { Globe } from "lucide-react";

type Lang = "RU" | "KG";

export function LanguageToggle() {
  const [lang, setLang] = React.useState<Lang>("RU");

  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white p-1 text-xs font-medium dark:border-slate-700 dark:bg-slate-900">
      <Globe className="ml-1 h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
      {(["RU", "KG"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-full px-2 py-1 transition ${
            lang === l
              ? "bg-brand-600 text-white"
              : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
