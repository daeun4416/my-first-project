import { TopNav } from "../../components/TopNav";
import AdminResetForm from "./AdminResetForm";

export default function AdminResetPage() {
  return (
    <main className="min-h-screen bg-stone-100 px-4 py-6 text-stone-950 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-3xl">
        <TopNav />

        <header className="mb-8 rounded-3xl border border-red-200 bg-red-50/80 p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-700">관리자 리셋</p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-stone-950">전체 주문 초기화</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-stone-700">
            전체 주문을 초기화하면 현재 남아있는 주문이 모두 삭제됩니다. 이 작업은 되돌릴 수 없습니다.
          </p>
        </header>

        <AdminResetForm />
      </section>
    </main>
  );
}
