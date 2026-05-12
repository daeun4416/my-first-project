"use server";

import { deleteAllOrders, deleteOrderById } from "../lib/supabase";

function getAdminPassword() {
  const adminPassword = process.env.ADMIN_RESET_PASSWORD;

  if (!adminPassword) {
    throw new Error("ADMIN_RESET_PASSWORD must be configured on the server.");
  }

  return adminPassword;
}

function verifyAdminPassword(password: string) {
  return password === getAdminPassword();
}

export type AdminActionResult = {
  ok: boolean;
  message: string;
};

export async function resetAllOrders(password: string): Promise<AdminActionResult> {
  if (!verifyAdminPassword(password)) {
    return { ok: false, message: "관리자 비밀번호가 올바르지 않습니다." };
  }

  await deleteAllOrders();

  return { ok: true, message: "전체 주문이 초기화되었습니다." };
}

export async function deleteOrderAsAdmin(
  orderId: string,
  password: string,
): Promise<AdminActionResult> {
  if (!verifyAdminPassword(password)) {
    return { ok: false, message: "관리자 비밀번호가 올바르지 않습니다." };
  }

  if (!orderId) {
    return { ok: false, message: "삭제할 주문 ID가 필요합니다." };
  }

  await deleteOrderById(orderId);

  return { ok: true, message: "항목이 삭제되었습니다." };
}

export async function verifyAdminMode(password: string): Promise<AdminActionResult> {
  if (!verifyAdminPassword(password)) {
    return { ok: false, message: "관리자 비밀번호가 올바르지 않습니다." };
  }

  return { ok: true, message: "관리자 모드가 활성화되었습니다." };
}
