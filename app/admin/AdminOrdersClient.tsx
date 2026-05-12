"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, type FormEvent } from "react";
import { deleteOrderAsAdmin, verifyAdminMode } from "./actions";
import { markServed } from "../actions";
import {
  formatCurrency,
  formatOrderTime,
  getOrderNote,
  parseOrderItems,
  type MenuItem,
  type Order,
  type OrderItem,
} from "../lib/orders";

interface AdminOrdersClientProps {
  orders: Order[];
  totalSales: number;
  menuStats: Array<MenuItem & { quantity: number; sales: number }>;
  readyItems: Array<{ order: Order; item: OrderItem }>;
}

export default function AdminOrdersClient({
  orders,
  totalSales,
  menuStats,
  readyItems,
}: AdminOrdersClientProps) {
  const router = useRouter();
  const [adminMode, setAdminMode] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [isPending, setIsPending] = useState(false);

  const statusText = useMemo(() => {
    if (!message) {
      return null;
    }

    return (
      <div
        className={`rounded-xl border px-4 py-3 text-sm font-semibold ${
          message.type === "success"
            ? "border-emerald-200 bg-emerald-50 text-emerald-800"
            : "border-rose-200 bg-rose-50 text-rose-800"
        }`}
      >
        {message.text}
      </div>
    );
  }, [message]);

  async function handleAdminModeSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!password.trim()) {
      setMessage({ type: "error", text: "관리자 비밀번호를 입력해 주세요." });
      return;
    }

    setIsPending(true);
    const result = await verifyAdminMode(password.trim());
    setIsPending(false);

    if (result.ok) {
      setAdminMode(true);
      setShowAdminModal(false);
      setPassword("");
      setMessage({ type: "success", text: result.message });
      return;
    }

    setMessage({ type: "error", text: result.message });
  }

  async function handleDelete(orderId: string) {
    if (!window.confirm("정말 이 항목을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.")) {
      return;
    }

    const adminPassword = window.prompt("삭제를 진행하려면 관리자 비밀번호를 입력해 주세요.");

    if (!adminPassword) {
      return;
    }

    setIsPending(true);
    const result = await deleteOrderAsAdmin(orderId, adminPassword.trim());
    setIsPending(false);

    if (result.ok) {
      setMessage({ type: "success", text: result.message });
      router.refresh();
      return;
    }

    setMessage({ type: "error", text: result.message });
  }

  return (
    <>
      <div className="mb-6 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <p className="text-sm font-semibold text-blue-700">Admin</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight">전체 주문 목록</h1>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Link
            href="/admin/reset"
            className="rounded-md border border-stone-300 bg-white px-4 py-3 text-base font-semibold text-stone-900 shadow-sm transition hover:border-rose-500 hover:text-rose-700"
          >
            리셋 관리
          </Link>
          <button
            type="button"
            onClick={() => {
              if (adminMode) {
                setAdminMode(false);
                setMessage({ type: "success", text: "관리자 모드가 비활성화되었습니다." });
                return;
              }

              setShowAdminModal(true);
              setMessage(null);
            }}
            className="rounded-md bg-blue-700 px-4 py-3 text-base font-semibold text-white transition hover:bg-blue-800"
          >
            {adminMode ? "관리자 모드 종료" : "관리자 모드"}
          </button>
        </div>
      </div>

      <div className="mb-6 rounded-lg border border-stone-300 bg-white px-5 py-4 shadow-sm">
        <p className="text-sm text-stone-500">총 매출</p>
        <p className="mt-1 text-2xl font-bold">{formatCurrency(totalSales)}</p>
      </div>

      {statusText}

      <section className="mb-6 rounded-lg border border-stone-300 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold">메뉴별 판매</h2>
          <p className="text-sm font-semibold text-stone-500">삭제 버튼은 관리자 모드에서만 표시됩니다.</p>
        </div>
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
          <div>
            <h2 className="text-xl font-bold">준비 완료 메뉴</h2>
            <p className="text-sm text-stone-500">현재 cooked 상태인 항목만 표시됩니다.</p>
          </div>
          <p className="text-sm font-semibold text-stone-500">총 {readyItems.length}건</p>
        </div>
        <div className="mt-4 grid gap-3">
          {readyItems.length === 0 ? (
            <p className="rounded-md border border-stone-200 p-5 text-stone-500">
              준비 완료된 메뉴가 없습니다.
            </p>
          ) : (
            readyItems.map(({ order, item }) => (
              <article
                key={`${order.id}-${item.name}`}
                className="rounded-md border border-blue-200 bg-blue-50 p-4 text-stone-950"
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
                      {item.cooked_at ? ` · 준비 ${formatOrderTime(item.cooked_at)}` : ""}
                    </p>
                    <p className="mt-2 text-sm">요청사항: {getOrderNote(order) || "없음"}</p>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-sm font-bold uppercase shadow-sm">
                    {item.status}
                  </span>
                </div>

                <form action={markServed} className="mt-4">
                  <input type="hidden" name="id" value={String(order.id)} />
                  <input type="hidden" name="itemName" value={item.name} />
                  <button
                    type="submit"
                    className="w-full rounded-md bg-blue-700 px-4 py-5 text-lg font-bold text-white transition hover:bg-blue-800"
                  >
                    {item.name} 서빙 완료
                  </button>
                </form>
              </article>
            ))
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
                          className={`font-semibold ${item.status === "served" ? "text-stone-400 line-through" : ""}`}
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
                <span className="font-semibold">{formatCurrency(items.reduce((sum, item) => sum + item.price * item.quantity, 0))}</span>
                <span className="space-y-2 text-sm font-bold uppercase">
                  <span>{order.status ?? "unknown"}</span>
                  {adminMode ? (
                    <button
                      type="button"
                      disabled={isPending}
                      onClick={() => handleDelete(String(order.id))}
                      className="mt-2 inline-flex rounded-md bg-rose-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      삭제
                    </button>
                  ) : null}
                </span>
              </article>
            );
          })
        )}
      </div>

      {showAdminModal ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-3xl border border-stone-200 bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-stone-500">관리자 모드 인증</p>
                <h2 className="mt-1 text-2xl font-bold">관리자 비밀번호를 입력하세요</h2>
              </div>
              <button
                type="button"
                onClick={() => setShowAdminModal(false)}
                className="rounded-full bg-stone-100 px-3 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-200"
              >
                닫기
              </button>
            </div>

            <form onSubmit={handleAdminModeSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-stone-700">관리자 비밀번호</label>
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="mt-2 w-full rounded-xl border border-stone-300 bg-stone-50 px-4 py-3 text-base outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAdminModal(false)}
                  className="rounded-md border border-stone-300 bg-white px-4 py-3 text-sm font-semibold text-stone-700 transition hover:bg-stone-100"
                >
                  취소
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="rounded-md bg-blue-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:opacity-50"
                >
                  인증
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </>
  );
}
