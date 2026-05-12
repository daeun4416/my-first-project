import Link from "next/link";
import { markCooked } from "../actions";
import { TopNav } from "../components/TopNav";
import {
  formatOrderTime,
  getOrderNote,
  hasPendingKitchenItems,
  menuItems,
  parseOrderItems,
} from "../lib/orders";
import { getOrders } from "../lib/supabase";

const allTab = "전체";

export default async function KitchenPage({
  searchParams,
}: {
  searchParams: Promise<{ menu?: string }>;
}) {
  const { menu } = await searchParams;
  const selectedMenu = menu ?? allTab;
  const orders = await getOrders("select=*&order=created_at.asc");
  const kitchenOrders = orders.filter(hasPendingKitchenItems);
  const filteredOrders =
    selectedMenu === allTab
      ? kitchenOrders
      : kitchenOrders.filter((order) =>
          parseOrderItems(order).some((item) => item.name === selectedMenu),
        );

  return (
    <main className="min-h-screen bg-stone-100 px-4 py-6 text-stone-950 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-5xl">
        <TopNav />

        <header className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-amber-700">Kitchen</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight">주방 주문 목록</h1>
          </div>
          <p className="rounded-md bg-white px-4 py-3 text-lg font-bold shadow-sm">
            대기 {filteredOrders.length}건
          </p>
        </header>

        <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
          {[allTab, ...menuItems.map((item) => item.name)].map((tab) => (
            <Link
              key={tab}
              href={tab === allTab ? "/kitchen" : `/kitchen?menu=${encodeURIComponent(tab)}`}
              className={`shrink-0 rounded-md border px-4 py-3 text-base font-bold ${
                selectedMenu === tab
                  ? "border-amber-700 bg-amber-500 text-stone-950"
                  : "border-stone-300 bg-white text-stone-800"
              }`}
            >
              {tab}
            </Link>
          ))}
        </div>

        <div className="grid gap-4">
          {filteredOrders.length === 0 ? (
            <p className="rounded-lg border border-stone-300 bg-white p-6 text-lg font-semibold text-stone-600">
              표시할 조리 대기 메뉴가 없습니다.
            </p>
          ) : (
            filteredOrders.map((order) => {
              const items = parseOrderItems(order);
              const visibleItems =
                selectedMenu === allTab
                  ? items
                  : items.filter((item) => item.name === selectedMenu);

              return (
                <article
                  key={order.id}
                  className="rounded-lg border border-stone-300 bg-white p-5 shadow-[0_10px_24px_rgba(68,64,60,0.12)]"
                >
                  <div className="flex flex-col gap-3 border-b border-dashed border-stone-300 pb-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-sm font-semibold text-stone-500">테이블</p>
                      <h2 className="text-3xl font-bold">#{order.table_number ?? "-"}</h2>
                    </div>
                    <div className="text-left sm:text-right">
                      <p className="text-sm font-semibold text-stone-500">주문 시간</p>
                      <p className="text-xl font-bold">{formatOrderTime(order.created_at)}</p>
                    </div>
                  </div>

                  <div className="grid gap-3 border-b border-dashed border-stone-300 py-4">
                    {visibleItems.map((item) => {
                      const isCooked = item.status === "cooked" || item.status === "served";
                      const canCook = item.status === "received";

                      return (
                        <div
                          key={item.name}
                          className="grid gap-3 rounded-md border border-stone-200 p-4"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className={isCooked ? "text-stone-400 line-through" : ""}>
                              <p className="text-xl font-bold">{item.name}</p>
                              <p className="mt-1 text-lg font-bold">x{item.quantity}</p>
                            </div>
                            <span
                              className={`rounded-full px-3 py-1 text-sm font-bold ${
                                isCooked
                                  ? "bg-stone-200 text-stone-500"
                                  : "bg-amber-100 text-amber-800"
                              }`}
                            >
                              {isCooked ? "완료" : "조리 대기"}
                            </span>
                          </div>

                          {canCook ? (
                            <form action={markCooked}>
                              <input type="hidden" name="id" value={String(order.id)} />
                              <input type="hidden" name="itemName" value={item.name} />
                              <button
                                type="submit"
                                className="w-full rounded-md bg-amber-500 px-5 py-5 text-lg font-bold text-stone-950 transition hover:bg-amber-400"
                              >
                                {item.name} 조리 완료
                              </button>
                            </form>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>

                  <p className="min-h-12 pt-4 text-base text-stone-700">
                    요청사항: {getOrderNote(order) || "없음"}
                  </p>
                </article>
              );
            })
          )}
        </div>
      </section>
    </main>
  );
}
