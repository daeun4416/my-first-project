import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { TopNav } from "../../components/TopNav";
import { deleteAllOrders } from "../../lib/supabase";

async function resetOrders(formData: FormData) {
  "use server";

  const password = String(formData.get("password") ?? "");

  if (!process.env.ADMIN_RESET_PASSWORD) {
    redirect("/admin/reset?result=missing-password");
  }

  if (password !== process.env.ADMIN_RESET_PASSWORD) {
    redirect("/admin/reset?result=wrong-password");
  }

  await deleteAllOrders();
  revalidatePath("/pos");
  revalidatePath("/kitchen");
  revalidatePath("/admin");
  revalidatePath("/admin/reset");
  redirect("/admin/reset?result=reset-complete");
}

export default async function AdminResetPage({
  searchParams,
}: {
  searchParams: Promise<{ result?: string }>;
}) {
  const { result } = await searchParams;

  return (
    <main className="min-h-screen bg-stone-100 px-4 py-6 text-stone-950 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-3xl">
        <TopNav />

        <header className="mb-6">
          <p className="text-sm font-semibold text-red-700">Admin</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">관리자 리셋</h1>
        </header>

        <form
          action={resetOrders}
          className="rounded-lg border border-stone-300 bg-white p-5 shadow-sm"
        >
          <label className="grid gap-2">
            <span className="text-lg font-bold">관리자 비밀번호</span>
            <input
              name="password"
              type="password"
              required
              className="rounded-md border border-stone-300 px-4 py-4 text-lg outline-none focus:border-red-700"
              placeholder="ADMIN_RESET_PASSWORD"
            />
          </label>

          <button
            type="submit"
            className="mt-5 w-full rounded-md bg-red-700 px-5 py-4 text-lg font-bold text-white transition hover:bg-red-800"
          >
            전체 주문 초기화
          </button>

          {result ? (
            <p className="mt-4 rounded-md bg-stone-100 px-4 py-3 text-base font-semibold text-stone-700">
              {result === "reset-complete"
                ? "전체 주문이 초기화되었습니다."
                : result === "wrong-password"
                  ? "관리자 비밀번호가 올바르지 않습니다."
                  : "ADMIN_RESET_PASSWORD 환경변수를 설정해 주세요."}
            </p>
          ) : null}
        </form>
      </section>
    </main>
  );
}
