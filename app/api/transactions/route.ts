import { NextResponse } from "next/server";
import { transactionSchema } from "@/lib/validations";
import { requireAuth, errorResponse, successResponse } from "@/lib/middleware";
import pool from "@/lib/db";
import { z } from "zod";
import { RowDataPacket } from "mysql2";

export async function GET(req: Request) {
  const auth = await requireAuth();
  if (!auth.authenticated) return auth.response;

  try {
    const [rows] = await pool.execute<RowDataPacket[]>(
      "SELECT * FROM transactions WHERE user_id = ? ORDER BY date DESC, created_at DESC",
      [auth.user.id]
    );
    return successResponse(rows);
  } catch (error) {
    return errorResponse("ไม่สามารถดึงข้อมูลรายการได้", 500);
  }
}

export async function POST(req: Request) {
  const auth = await requireAuth();
  if (!auth.authenticated) return auth.response;

  try {
    const body = await req.json();
    const { type, amount, category, date, description } = transactionSchema.parse(body);

    await pool.execute(
      "INSERT INTO transactions (user_id, type, amount, category, date, description) VALUES (?, ?, ?, ?, ?, ?)",
      [auth.user.id, type, amount, category, date, description || null]
    );

    return successResponse({ message: "เพิ่มรายการสำเร็จ" }, 201);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return errorResponse(error.issues[0].message, 400);
    }
    return errorResponse("ไม่สามารถสร้างรายการได้", 500);
  }
}
