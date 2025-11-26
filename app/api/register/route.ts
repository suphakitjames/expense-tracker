import { NextResponse } from "next/server";
import pool from "@/lib/db";
import bcrypt from "bcrypt";
import { registerSchema } from "@/lib/validations";
import { errorResponse, successResponse } from "@/lib/middleware";
import { rateLimit, getClientIp } from "@/lib/rate-limit";
import { z } from "zod";

export async function POST(req: Request) {
  // Rate limiting: 5 registrations per hour per IP
  const clientIp = getClientIp(req);
  const rateLimitResult = rateLimit(`register:${clientIp}`, {
    maxRequests: 5,
    windowMs: 60 * 60 * 1000, // 1 hour
  });

  if (!rateLimitResult.allowed) {
    return errorResponse(
      "คุณลงทะเบียนบ่อยเกินไป กรุณาลองใหม่ภายหลัง",
      429
    );
  }

  try {
    const body = await req.json();
    const { username, password } = registerSchema.parse(body);

    // Check if user exists
    const [existingUsers]: any = await pool.execute(
      "SELECT id FROM users WHERE username = ?",
      [username]
    );

    if (existingUsers.length > 0) {
      return errorResponse("ชื่อผู้ใช้นี้ถูกใช้งานแล้ว", 400);
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user
    await pool.execute(
      "INSERT INTO users (username, password) VALUES (?, ?)",
      [username, hashedPassword]
    );

    return successResponse(
      { message: "ลงทะเบียนสำเร็จ" },
      201
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return errorResponse(error.issues[0].message, 400);
    }
    return errorResponse("เกิดข้อผิดพลาดภายในเซิร์ฟเวอร์", 500);
  }
}
