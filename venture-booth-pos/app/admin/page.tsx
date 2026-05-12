import { markServed } from "../actions";
import { TopNav } from "../components/TopNav";
import {
  formatCurrency,
  formatOrderTime,
  getOrderNote,
  getOrderTotal,
  menuItems,
  parseOrderItems,
} from "../lib/orders";
import { getOrders } from "../lib/supabase";

export default async function AdminPage() {
  const orders = await getOrders("select=*&order=created_at.asc");
  const totalSales = orders.reduce((sum, order) => sum + getOrderTotal(order), 0);
  const readyItems = orders.flatMap((order) =>
    parseOrderItems(order)
      .filter((item) => item.status === "cooked" || item.status === "served")
      .map((item) => ({ order, item })),
  );
  const menuStats = menuItems.map((menu) => {
    const quantity = orders.reduce(
      (sum, order) =>
        sum +
        parseOrderItems(order)
          .filter((item) => item.name === menu.name)
          .reduce((itemSum, item) => itemSum + item.quantity, 0),
      0,
    );

    return {
      ...menu,
      quantity,
      sales: quantity * menu.price,
    };
  });

  return (
    <main className="min-h-screen bg-stone-100 px-4 py-6 text-stone-950 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-6xl">
        <TopNav />

        <header className="mb-6 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
          <div>
            <p className="text-sm font-semibold text-blue-700">Admin</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight">전체 주문 목록</h1>
          </div>
          <div className="rounded-lg border border-stone-300 bg-white px-5 py-4 shadow-sm">
            <p className="text-sm text-stone-500">총 매출</p>
            <p className="mt-1 text-2xl font-bold">{formatCurrency(totalSales)}</p>
          </div>
        </header>

        <section className="mb-6 rounded-lg border border-stone-300 bg-white p-5 shadow-sm">
          <h2 className="text-xl font-bold">메뉴별 판매</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {menuStats.map((item) => (
              <div key={item.name} className="rounded-md border border-stone-200 p-4">
                <p className="font-bold">{item.name}</p>
                <p className="mt-2 text-sm text-stone-500">판매 수량</p>
                <p className="text-lg font-bold">{item.quantity}개</p>
                <p className="mt-2 text-sm text-stone-500">매출</p>
                <p className="text-lg font-bold">{formatCurrency(item.sales)}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-6 rounded-lg border border-stone-300 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold">준비 완료 메뉴</h2>
            <p className="text-sm font-semibold text-stone-500">
              cooked / served 항목만 표시
            </p>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {readyItems.length === 0 ? (
              <p className="rounded-md border border-stone-200 p-5 text-stone-500 md:col-span-2">
                준비 완료된 메뉴가 없습니다.
              </p>
            ) : (
              readyItems.map(({ order, item }) => {
                const isServed = item.status === "served";

                return (
                  <article
                    key={`${order.id}-${item.name}`}
                    className={`rounded-md border p-4 ${
                      isServed
                        ? "border-stone-200 bg-stone-100 text-stone-400"
                        : "border-blue-200 bg-blue-50 text-stone-950"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-stone-500">
                          {order.table_number ?? "-"}번 테이블
                        </p>
                        <h3 className="mt-1 text-xl font-bold">
                          {item.name} x{item.quantity} 준비 완료
                        </h3>
                        <p className="mt-2 text-sm">
                          주문 {formatOrderTime(order.created_at)}
                          {item.cooked_at
                            ? ` · 준비 ${formatOrderTime(item.cooked_at)}`
                            : ""}
                        </p>
                        <p className="mt-2 text-sm">
                          요청사항: {getOrderNote(order) || "없음"}
                        </p>
                      </div>
                      <span className="rounded-full bg-white px-3 py-1 text-sm font-bold uppercase shadow-sm">
                        {item.status}
                      </span>
                    </div>

                    {item.status === "cooked" ? (
                      <form action={markServed} className="mt-4">
                        <input type="hidden" name="id" value={String(order.id)} />
                        <input type="hidden" name="itemName" value={item.name} />
                        <button
                          type="submit"
                          className="w-full rounded-md bg-blue-700 px-4 py-3 text-base font-bold text-white transition hover:bg-blue-800"
                        >
                          {item.name} 서빙 완료
                        </button>
                      </form>
                    ) : null}
                  </article>
                );
              })
            )}
          </div>
        </section>

        <div className="overflow-hidden rounded-lg border border-stone-300 bg-white shadow-sm">
          <div className="hidden grid-cols-[5rem_5rem_1fr_6rem_8rem] gap-3 border-b border-stone-200 px-4 py-3 text-sm font-semibold text-stone-600 md:grid">
            <span>시간</span>
            <span>테이블</span>
            <span>메뉴</span>
            <span>금액</span>
            <span>상태</span>
          </div>

          {orders.length === 0 ? (
            <p className="px-4 py-8 text-center text-stone-500">등록된 주문이 없습니다.</p>
          ) : (
            orders.map((order) => {
              const isServed = order.status === "served";
              const items = parseOrderItems(order);

              return (
                <article
                  key={order.id}
                  className={`grid gap-3 border-b border-stone-200 px-4 py-4 last:border-b-0 md:grid-cols-[5rem_5rem_1fr_6rem_8rem] md:items-center ${
                    isServed ? "bg-stone-100 text-stone-400" : "bg-white"
                  }`}
                >
                  <span className="font-semibold">{formatOrderTime(order.created_at)}</span>
                  <span className="font-bold">#{order.table_number ?? "-"}</span>
                  <div>
                    <div className="grid gap-1">
                      {items.length > 0 ? (
                        items.map((item) => (
                          <p
                            key={item.name}
                            className={`font-semibold ${
                              item.status === "served" ? "text-stone-400 line-through" : ""
                            }`}
                          >
                            {item.name} x{item.quantity} · {item.status}
                          </p>
                        ))
                      ) : (
                        <p className="font-semibold">메뉴 없음</p>
                      )}
                    </div>
                    <p className="mt-2 text-sm">요청사항: {getOrderNote(order) || "없음"}</p>
                  </div>
                  <span className="font-semibold">{formatCurrency(getOrderTotal(order))}</span>
                  <span className="text-sm font-bold uppercase">{order.status ?? "unknown"}</span>
                </article>
              );
            })
          )}
        </div>
      </section>
    </main>
  );
}
