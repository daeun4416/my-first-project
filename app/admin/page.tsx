import { TopNav } from "../components/TopNav";
import { getOrderTotal, menuItems, parseOrderItems } from "../lib/orders";
import { getOrders } from "../lib/supabase";
import AdminOrdersClient from "./AdminOrdersClient";

export default async function AdminPage() {
  const orders = await getOrders("select=*&order=created_at.asc");
  const totalSales = orders.reduce((sum, order) => sum + getOrderTotal(order), 0);
  const readyItems = orders.flatMap((order) =>
    parseOrderItems(order)
      .filter((item) => item.status === "cooked")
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
      <section className="mx-auto max-w-4xl">
        <TopNav />
        <AdminOrdersClient
          orders={orders}
          totalSales={totalSales}
          readyItems={readyItems}
          menuStats={menuStats}
        />
      </section>
    </main>
  );
}
