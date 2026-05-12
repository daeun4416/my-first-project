import type { ItemStatus, Order, OrderItem } from "./orders";

function supabaseHeaders(prefer = "return=minimal") {
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!anonKey) {
    throw new Error("NEXT_PUBLIC_SUPABASE_ANON_KEY is not configured.");
  }

  return {
    apikey: anonKey,
    Authorization: `Bearer ${anonKey}`,
    "Content-Type": "application/json",
    Prefer: prefer,
  };
}

function supabaseServiceHeaders(prefer = "return=minimal") {
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (serviceKey) {
    return {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      "Content-Type": "application/json",
      Prefer: prefer,
    };
  }

  return supabaseHeaders(prefer);
}

function supabaseUrl(path: string) {
  const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

  if (!baseUrl) {
    throw new Error("NEXT_PUBLIC_SUPABASE_URL is not configured.");
  }

  return `${baseUrl.replace(/\/$/, "")}/rest/v1/${path}`;
}

export async function getOrders(query = "select=*&order=created_at.asc") {
  const response = await fetch(supabaseUrl(`orders?${query}`), {
    headers: supabaseHeaders(),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to load orders: ${await response.text()}`);
  }

  return (await response.json()) as Order[];
}

export async function getOrderById(id: string) {
  const response = await fetch(
    supabaseUrl(`orders?select=*&id=eq.${encodeURIComponent(id)}&limit=1`),
    {
      headers: supabaseHeaders(),
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error(`Failed to load order: ${await response.text()}`);
  }

  const orders = (await response.json()) as Order[];
  return orders[0] ?? null;
}

export async function insertOrder(payload: {
  table_number: string;
  items: OrderItem[];
  request: string;
  total_price: number;
  status: "received";
}) {
  const response = await fetch(supabaseUrl("orders"), {
    method: "POST",
    headers: supabaseHeaders(),
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Failed to create order: ${await response.text()}`);
  }
}

export async function updateOrderItems(
  id: string,
  items: OrderItem[],
  status: ItemStatus,
) {
  const response = await fetch(supabaseUrl(`orders?id=eq.${encodeURIComponent(id)}`), {
    method: "PATCH",
    headers: supabaseHeaders(),
    body: JSON.stringify({ items, status }),
  });

  if (!response.ok) {
    throw new Error(`Failed to update order items: ${await response.text()}`);
  }
}

export async function deleteAllOrders() {
  const response = await fetch(
    supabaseUrl("orders?id=neq.00000000-0000-0000-0000-000000000000"),
    {
      method: "DELETE",
      headers: supabaseServiceHeaders(),
    },
  );

  if (!response.ok) {
    throw new Error(`Failed to delete all orders: ${await response.text()}`);
  }
}

export async function deleteOrderById(id: string) {
  const response = await fetch(
    supabaseUrl(`orders?id=eq.${encodeURIComponent(id)}`),
    {
      method: "DELETE",
      headers: supabaseServiceHeaders(),
    },
  );

  if (!response.ok) {
    throw new Error(`Failed to delete order: ${await response.text()}`);
  }
}
