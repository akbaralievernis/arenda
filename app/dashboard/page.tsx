import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/actions/auth";

export const metadata = { title: "Личный кабинет" };

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login?redirectTo=/dashboard");

  const { data: profile } = (await supabase
    .from("profiles")
    .select("full_name, phone, role")
    .eq("id", user.id)
    .single()) as any;

  return (
    <main className="container py-12">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Здравствуйте, {profile?.full_name ?? user.email}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Роль: <span className="font-medium">{profile?.role ?? "—"}</span>
          </p>
        </div>

        <form action={signOut}>
          <button
            type="submit"
            className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold transition hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            Выйти
          </button>
        </form>
      </header>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-lg font-semibold">Профиль создан</h2>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <Row label="Email" value={user.email} />
          <Row label="Имя" value={profile?.full_name} />
          <Row label="Телефон" value={profile?.phone} />
          <Row label="ID" value={user.id} mono />
        </dl>
      </section>
    </main>
  );
}

function Row({
  label,
  value,
  mono,
}: {
  label: string;
  value?: string | null;
  mono?: boolean;
}) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-slate-500">{label}</dt>
      <dd className={mono ? "font-mono text-xs" : "font-medium"}>
        {value ?? "—"}
      </dd>
    </div>
  );
}
