"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type AuthState = {
  ok: boolean;
  message?: string;
  fieldErrors?: Partial<Record<"email" | "password" | "fullName" | "phone", string>>;
};

const PASSWORD_MIN = 8;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function siteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}

export async function signUp(
  _prev: AuthState | null,
  formData: FormData,
): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const fullName = String(formData.get("fullName") ?? "").trim();
  const phoneRaw = String(formData.get("phone") ?? "").trim();
  const phone = phoneRaw.length ? phoneRaw : null;
  const redirectTo = String(formData.get("redirectTo") ?? "/dashboard");

  const fieldErrors: AuthState["fieldErrors"] = {};
  if (!EMAIL_RE.test(email)) fieldErrors.email = "Введите корректный email";
  if (password.length < PASSWORD_MIN)
    fieldErrors.password = `Пароль должен быть не короче ${PASSWORD_MIN} символов`;
  if (fullName.length < 2) fieldErrors.fullName = "Укажите имя и фамилию";
  if (Object.keys(fieldErrors).length) return { ok: false, fieldErrors };

  const supabase = await createClient();

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      // `data` lands in auth.users.raw_user_meta_data, where the
      // handle_new_user() trigger reads it to populate public.profiles.
      data: {
        full_name: fullName,
        phone,
      },
      emailRedirectTo: `${siteUrl()}/auth/callback?next=${encodeURIComponent(redirectTo)}`,
    },
  });

  if (error) return { ok: false, message: error.message };

  // If email confirmation is required, no session is returned — stay on the page.
  if (!data.session) {
    return {
      ok: true,
      message: "Мы отправили письмо для подтверждения на " + email,
    };
  }

  revalidatePath("/", "layout");
  redirect(redirectTo);
}

export async function signInWithPassword(
  _prev: AuthState | null,
  formData: FormData,
): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const redirectTo = String(formData.get("redirectTo") ?? "/dashboard");

  if (!EMAIL_RE.test(email) || !password) {
    return { ok: false, message: "Введите email и пароль" };
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) return { ok: false, message: "Неверный email или пароль" };

  revalidatePath("/", "layout");
  redirect(redirectTo);
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/");
}
