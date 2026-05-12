"use server";

import { revalidatePath } from "next/cache";
import { getOrderById, insertOrder, updateOrderItems } from "./lib/supabase";
import {
  getAggregateOrderStatus,
  menuItems,
  parseOrderItems,
  type OrderItem,
} from "./lib/orders";

type OrderInputItem = {
  name: string;
  price: number;
  quantity: number;
};

export async function createOrder(payload: {
  tableNumber: string;
  note: string;
  items: OrderInputItem[];
}) {
  const tableNumber = payload.tableNumber.trim();
  const items = payload.items
    .map<OrderItem | null>((item) => {
      const menu = menuItems.find((menuItem) => menuItem.name === item.name);
      const quantity = Number(item.quantity);

      if (!menu || !Number.isFinite(quantity) || quantity < 1) {
        return null;
      }

      return {
        name: menu.name,
        price: menu.price,
        quantity,
        status: "received" as const,
        cooked_at: null,
        served_at: null,
      };
    })
    .filter((item): item is OrderItem => item !== null);

  if (!tableNumber || items.length === 0) {
    return { ok: false, message: "테이블 번호와 메뉴를 확인해 주세요." };
  }

  await insertOrder({
    table_number: tableNumber,
    items,
    request: payload.note.trim(),
    total_price: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    status: "received",
  });

  revalidatePath("/pos");
  revalidatePath("/kitchen");
  revalidatePath("/admin");

  return { ok: true, message: "주문이 등록되었습니다." };
}

export async function markCooked(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const itemName = String(formData.get("itemName") ?? "");

  if (!id || !itemName) {
    return;
  }

  await updateItemStatus(id, itemName, "cooked");
  revalidatePath("/kitchen");
  revalidatePath("/admin");
}

export async function markServed(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  const itemName = String(formData.get("itemName") ?? "");

  if (!id || !itemName) {
    return;
  }

  await updateItemStatus(id, itemName, "served");
  revalidatePath("/kitchen");
  revalidatePath("/admin");
}

async function updateItemStatus(
  id: string,
  itemName: string,
  nextStatus: "cooked" | "served",
) {
  const order = await getOrderById(id);

  if (!order) {
    return;
  }

  const now = new Date().toISOString();
  const items = parseOrderItems(order).map((item) => {
    if (item.name !== itemName) {
      return item;
    }

    if (nextStatus === "cooked" && item.status !== "received") {
      return item;
    }

    if (nextStatus === "served" && item.status !== "cooked") {
      return item;
    }

    return {
      ...item,
      status: nextStatus,
      cooked_at: nextStatus === "cooked" ? now : item.cooked_at,
      served_at: nextStatus === "served" ? now : item.served_at,
    };
  });

  await updateOrderItems(id, items, getAggregateOrderStatus(items));
}
