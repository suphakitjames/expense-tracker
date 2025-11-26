import { NextResponse } from "next/server";
import { transactionSchema } from "@/lib/validations";
import { requireAuth, errorResponse, successResponse } from "@/lib/middleware";
import pool from "@/lib/db";
import { z } from "zod";
import { ResultSetHeader } from "mysql2";

export async function PUT(req: Request, props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const auth = await requireAuth();
  if (!auth.authenticated) return auth.response;

  try {
    const body = await req.json();
    const { type, amount, category, date, description } = transactionSchema.parse(body);
    const { id } = params;

    const [result] = await pool.execute<ResultSetHeader>(
      "UPDATE transactions SET type = ?, amount = ?, category = ?, date = ?, description = ? WHERE id = ? AND user_id = ?",
      [type, amount, category, date, description || null, id, auth.user.id]
    );

    if (result.affectedRows === 0) {
      return errorResponse("ไม่พบรายการหรือไม่มีสิทธิ์เข้าถึง", 404);
    }

    return successResponse({ message: "อัพเดทรายการสำเร็จ" });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return errorResponse(error.issues[0].message, 400);
    }
    return errorResponse("ไม่สามารถอัพเดทรายการได้", 500);
  }
}

export async function DELETE(req: Request, props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const auth = await requireAuth();
  if (!auth.authenticated) return auth.response;

  try {
    const { id } = params;

    const [result] = await pool.execute<ResultSetHeader>(
      "DELETE FROM transactions WHERE id = ? AND user_id = ?",
      [id, auth.user.id]
    );

    if (result.affectedRows === 0) {
      return errorResponse("ไม่พบรายการหรือไม่มีสิทธิ์เข้าถึง", 404);
    }

    return successResponse({ message: "ลบรายการสำเร็จ" });
  } catch (error) {
    return errorResponse("ไม่สามารถลบรายการได้", 500);
  }
}
