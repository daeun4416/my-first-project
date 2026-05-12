"use client";

import { useState, type FormEvent } from "react";
import { resetAllOrders } from "../actions";

export default function AdminResetForm() {
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!password.trim()) {
      setMessage({ type: "error", text: "관리자 비밀번호를 입력해 주세요." });
      return;
    }

    const confirmed = window.confirm(
      "정말 전체 주문을 초기화하시겠습니까? 이 작업은 되돌릴 수 없습니다.",
    );

    if (!confirmed) {
      return;
    }

    setIsPending(true);
    const result = await resetAllOrders(password.trim());
    setIsPending(false);

    if (result.ok) {
      setMessage({ type: "success", text: result.message });
      setPassword("");
      return;
    }

    setMessage({ type: "error", text: result.message });
  }

  return (
    <div className="mt-8 rounded-3xl border border-red-200 bg-white/90 p-6 shadow-sm">
      {message ? (
        <div
          className={`rounded-2xl border px-4 py-3 text-sm font-semibold ${
            message.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-rose-200 bg-rose-50 text-rose-800"
          }`}
        >
          {message.text}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div>
          <label htmlFor="reset-password" className="block text-sm font-semibold text-stone-700">
            관리자 비밀번호
          </label>
          <input
            id="reset-password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-3 w-full rounded-2xl border border-stone-300 bg-stone-50 px-4 py-4 text-base outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100"
            placeholder="비밀번호를 입력하세요"
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded-2xl bg-red-600 px-5 py-5 text-lg font-bold text-white transition hover:bg-red-700 disabled:opacity-50"
        >
          전체 주문 초기화
        </button>
      </form>
    </div>
  );
}
