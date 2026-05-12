"use client";

import { useMemo, useState, useTransition } from "react";
import { createOrder } from "../actions";
import { formatCurrency, type MenuItem } from "../lib/orders";

type Quantities = Record<string, number>;

export function PosOrderForm({ menuItems }: { menuItems: MenuItem[] }) {
  const [tableNumber, setTableNumber] = useState("");
  const [note, setNote] = useState("");
  const [quantities, setQuantities] = useState<Quantities>({});
  const [showConfirm, setShowConfirm] = useState(false);
  const [message, setMessage] = useState("");
  const [isPending, startTransition] = useTransition();

  const selectedItems = useMemo(
    () =>
      menuItems
        .map((item) => ({
          ...item,
          quantity: quantities[item.name] ?? 0,
        }))
        .filter((item) => item.quantity > 0),
    [menuItems, quantities],
  );

  const totalPrice = selectedItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  function updateQuantity(name: string, nextValue: number) {
    setQuantities((current) => ({
      ...current,
      [name]: Math.max(0, nextValue),
    }));
  }

  function openConfirm() {
    setMessage("");

    if (!tableNumber.trim()) {
      setMessage("테이블 번호를 입력해 주세요.");
      return;
    }

    if (selectedItems.length === 0) {
      setMessage("메뉴 수량을 1개 이상 선택해 주세요.");
      return;
    }

    setShowConfirm(true);
  }

  function submitOrder() {
    startTransition(async () => {
      const result = await createOrder({
        tableNumber,
        note,
        items: selectedItems,
      });

      if (result.ok) {
        setTableNumber("");
        setNote("");
        setQuantities({});
        setShowConfirm(false);
      }

      setMessage(result.message);
    });
  }

  return (
    <>
      <div className="rounded-lg border border-stone-300 bg-[#fffdf7] p-4 shadow-sm sm:p-6">
        <div className="grid gap-4 border-b border-dashed border-stone-300 pb-5">
          <label className="grid gap-2">
            <span className="text-lg font-bold">테이블 번호</span>
            <input
              value={tableNumber}
              onChange={(event) => setTableNumber(event.target.value)}
              required
              inputMode="numeric"
              className="w-full rounded-md border border-stone-300 bg-white px-4 py-4 text-xl font-semibold outline-none focus:border-emerald-700"
              placeholder="예: 16"
            />
          </label>
        </div>

        <div className="grid gap-3 py-5">
          {menuItems.map((item) => {
            const quantity = quantities[item.name] ?? 0;

            return (
              <div
                key={item.name}
                className="grid grid-cols-1 gap-3 rounded-md border border-stone-200 bg-white p-4 sm:grid-cols-[1fr_auto] sm:p-3"
              >
                <div>
                  <p className="text-lg font-bold">{item.name}</p>
                  <p className="mt-1 text-base text-stone-600">
                    {formatCurrency(item.price)}
                  </p>
                </div>
                <div className="grid grid-cols-[4rem_3rem_4rem] items-center justify-center gap-2 sm:grid-cols-[3.5rem_3rem_3.5rem]">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.name, quantity - 1)}
                    className="h-16 w-full rounded-md bg-stone-200 text-3xl font-bold text-stone-900 transition hover:bg-stone-300 sm:h-14"
                  >
                    -
                  </button>
                  <span className="text-center text-2xl font-bold">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.name, quantity + 1)}
                    className="h-16 w-full rounded-md bg-emerald-700 text-3xl font-bold text-white transition hover:bg-emerald-800 sm:h-14"
                  >
                    +
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <label className="grid gap-2 border-t border-dashed border-stone-300 pt-5">
          <span className="text-lg font-bold">요청사항</span>
          <textarea
            value={note}
            onChange={(event) => setNote(event.target.value)}
            rows={4}
            className="w-full resize-none rounded-md border border-stone-300 bg-white px-4 py-3 text-lg outline-none focus:border-emerald-700"
            placeholder="예: 맵지 않게, 앞접시 요청"
          />
        </label>

        <div className="mt-5 flex flex-col gap-4 border-t border-dashed border-stone-300 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-stone-500">합계</p>
            <p className="text-2xl font-bold">{formatCurrency(totalPrice)}</p>
          </div>
          <button
            type="button"
            onClick={openConfirm}
            className="w-full rounded-md bg-emerald-700 px-7 py-4 text-lg font-bold text-white transition hover:bg-emerald-800 sm:w-auto"
          >
            주문 등록
          </button>
        </div>

        {message ? (
          <p className="mt-4 rounded-md bg-stone-100 px-4 py-3 text-base font-semibold text-stone-700">
            {message}
          </p>
        ) : null}
      </div>

      {showConfirm ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/45 px-4">
          <div className="w-full max-w-md rounded-lg bg-white p-5 shadow-xl">
            <p className="whitespace-pre-line text-xl font-bold leading-9 text-stone-950">
              {`-${tableNumber.trim()}번 테이블-\n${selectedItems
                .map((item) => `${item.name} x${item.quantity}`)
                .join(", ")}\n메뉴 주문을 하시겠습니까?`}
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setShowConfirm(false)}
                className="h-12 rounded-md border border-stone-300 bg-white px-4 py-3 text-lg font-bold text-stone-900"
              >
                취소
              </button>
              <button
                type="button"
                onClick={submitOrder}
                disabled={isPending}
                className="h-12 rounded-md bg-emerald-700 px-4 py-3 text-lg font-bold text-white disabled:bg-stone-400"
              >
                {isPending ? "저장 중" : "확인"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
