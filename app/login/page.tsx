import { AuthForm } from "@/components/auth/AuthForm";

export const metadata = {
  title: "Вход",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirectTo?: string }>;
}) {
  const { redirectTo } = await searchParams;

  return (
    <main className="container flex min-h-screen items-center justify-center py-12">
      <AuthForm redirectTo={redirectTo ?? "/dashboard"} />
    </main>
  );
}
