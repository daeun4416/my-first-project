import { TopNav } from "../components/TopNav";
import { menuItems } from "../lib/orders";
import { PosOrderForm } from "./PosOrderForm";

export default function PosPage() {
  return (
    <main className="min-h-screen bg-stone-100 px-4 py-6 text-stone-950 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-4xl">
        <TopNav />

        <header className="mb-5">
          <p className="text-sm font-semibold text-emerald-700">POS</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">홀 주문 입력</h1>
        </header>

        <PosOrderForm menuItems={menuItems} />
      </section>
    </main>
  );
}
