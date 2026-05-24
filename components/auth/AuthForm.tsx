"use client";

import * as React from "react";
import { useFormStatus, useFormState } from "react-dom";
import { Loader2 } from "lucide-react";

import {
  signInWithPassword,
  signUp,
  type AuthState,
} from "@/app/actions/auth";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Mode = "signin" | "signup";
const INITIAL: AuthState = { ok: false };

export function AuthForm({
  defaultMode = "signin",
  redirectTo = "/dashboard",
}: {
  defaultMode?: Mode;
  redirectTo?: string;
}) {
  return (
    <Card className="mx-auto w-full max-w-md">
      <CardHeader className="space-y-1 text-center">
        <CardTitle className="text-2xl font-bold">OshRent</CardTitle>
        <CardDescription>Войдите или создайте аккаунт</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue={defaultMode} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="signin">Вход</TabsTrigger>
            <TabsTrigger value="signup">Регистрация</TabsTrigger>
          </TabsList>

          <TabsContent value="signin" className="mt-6">
            <SignInForm redirectTo={redirectTo} />
          </TabsContent>
          <TabsContent value="signup" className="mt-6">
            <SignUpForm redirectTo={redirectTo} />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

function SignInForm({ redirectTo }: { redirectTo: string }) {
  const [state, formAction] = useFormState(signInWithPassword, INITIAL);

  return (
    <form action={formAction} className="space-y-4" noValidate>
      <input type="hidden" name="redirectTo" value={redirectTo} />

      <Field
        id="signin-email"
        name="email"
        type="email"
        label="Email"
        autoComplete="email"
        required
      />
      <Field
        id="signin-password"
        name="password"
        type="password"
        label="Пароль"
        autoComplete="current-password"
        required
      />

      <FormError message={state.message} />
      <SubmitButton label="Войти" pendingLabel="Входим..." />
    </form>
  );
}

function SignUpForm({ redirectTo }: { redirectTo: string }) {
  const [state, formAction] = useFormState(signUp, INITIAL);
  const errors = state.fieldErrors ?? {};

  return (
    <form action={formAction} className="space-y-4" noValidate>
      <input type="hidden" name="redirectTo" value={redirectTo} />

      <Field
        id="signup-fullName"
        name="fullName"
        label="Имя и фамилия"
        autoComplete="name"
        required
        error={errors.fullName}
      />
      <Field
        id="signup-email"
        name="email"
        type="email"
        label="Email"
        autoComplete="email"
        required
        error={errors.email}
      />
      <Field
        id="signup-phone"
        name="phone"
        type="tel"
        label="Телефон (необязательно)"
        autoComplete="tel"
        placeholder="+996 555 00 00 00"
        error={errors.phone}
      />
      <Field
        id="signup-password"
        name="password"
        type="password"
        label="Пароль"
        autoComplete="new-password"
        required
        hint="Минимум 8 символов"
        error={errors.password}
      />

      {state.ok && state.message && (
        <p
          role="status"
          className="rounded-md border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-300"
        >
          {state.message}
        </p>
      )}
      {!state.ok && <FormError message={state.message} />}

      <SubmitButton label="Создать аккаунт" pendingLabel="Создаём..." />
    </form>
  );
}

function Field({
  id,
  name,
  label,
  type = "text",
  hint,
  error,
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  name: string;
  label: string;
  hint?: string;
  error?: string;
}) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        name={name}
        type={type}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        {...rest}
      />
      {hint && !error && (
        <p id={`${id}-hint`} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

function FormError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p
      role="alert"
      className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive"
    >
      {message}
    </p>
  );
}

function SubmitButton({
  label,
  pendingLabel,
}: {
  label: string;
  pendingLabel: string;
}) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {pending ? pendingLabel : label}
    </Button>
  );
}
