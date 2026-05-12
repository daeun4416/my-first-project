export type MenuItem = {
  name: string;
  price: number;
};

export type ItemStatus = "received" | "cooked" | "served";

export type OrderItem = MenuItem & {
  quantity: number;
  status: ItemStatus;
  cooked_at?: string | null;
  served_at?: string | null;
};

export type Order = {
  id: string | number;
  table_number: string | number | null;
  items?: OrderItem[] | string | null;
  menu_item?: string | null;
  quantity?: number | null;
  price?: number | null;
  request?: string | null;
  note?: string | null;
  total_price: number | null;
  status: string | null;
  created_at?: string | null;
};

export const menuItems: MenuItem[] = [
  { name: "두부김치", price: 19900 },
  { name: "해물파전", price: 19900 },
  { name: "오뎅탕", price: 17900 },
  { name: "황도", price: 7900 },
  { name: "떡갈비", price: 9900 },
  { name: "허니버터 옥수수", price: 7900 },
  { name: "뿌링 알감자", price: 8900 },
];

export function formatCurrency(value: number) {
  return `${value.toLocaleString("ko-KR")}원`;
}

export function formatOrderTime(value?: string | null) {
  if (!value) {
    return "-";
  }

  return new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date(value));
}

export function getOrderNote(order: Order) {
  return order.request || order.note || "";
}

export function parseOrderItems(order: Order): OrderItem[] {
  if (Array.isArray(order.items)) {
    return order.items
      .map(normalizeItem)
      .filter((item): item is OrderItem => item !== null);
  }

  if (typeof order.items === "string") {
    try {
      const parsed = JSON.parse(order.items);

      if (Array.isArray(parsed)) {
        return parsed
          .map(normalizeItem)
          .filter((item): item is OrderItem => item !== null);
      }
    } catch {
      return [];
    }
  }

  if (order.menu_item && order.quantity) {
    const knownMenu = menuItems.find((item) => item.name === order.menu_item);
    const price = Number(order.price ?? knownMenu?.price ?? order.total_price ?? 0);

    return [
      {
        name: order.menu_item,
        price,
        quantity: Number(order.quantity),
        status: normalizeStatus(order.status),
      },
    ];
  }

  return [];
}

export function getOrderTotal(order: Order) {
  const totalPrice = Number(order.total_price ?? 0);

  if (totalPrice > 0) {
    return totalPrice;
  }

  return parseOrderItems(order).reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
}

export function hasPendingKitchenItems(order: Order) {
  return parseOrderItems(order).some((item) => item.status === "received");
}

export function getAggregateOrderStatus(items: OrderItem[]) {
  if (items.every((item) => item.status === "served")) {
    return "served";
  }

  if (items.every((item) => item.status === "cooked" || item.status === "served")) {
    return "cooked";
  }

  return "received";
}

function normalizeItem(value: unknown): OrderItem | null {
  if (!value || typeof value !== "object") {
    return null;
  }

  const item = value as Partial<OrderItem> & { cooked?: boolean };
  const name = typeof item.name === "string" ? item.name : "";
  const price = Number(item.price);
  const quantity = Number(item.quantity);

  if (!name || !Number.isFinite(price) || !Number.isFinite(quantity) || quantity < 1) {
    return null;
  }

  return {
    name,
    price,
    quantity,
    status: item.cooked ? "cooked" : normalizeStatus(item.status),
    cooked_at: typeof item.cooked_at === "string" ? item.cooked_at : null,
    served_at: typeof item.served_at === "string" ? item.served_at : null,
  };
}

function normalizeStatus(value: unknown): ItemStatus {
  if (value === "cooked" || value === "served") {
    return value;
  }

  return "received";
}
