import { z } from "zod";

/**
 * Password validation schema with strong requirements
 */
export const passwordSchema = z.string()
  .min(8, "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร")
  .regex(/[A-Z]/, "รหัสผ่านต้องมีตัวพิมพ์ใหญ่อย่างน้อย 1 ตัว")
  .regex(/[a-z]/, "รหัสผ่านต้องมีตัวพิมพ์เล็กอย่างน้อย 1 ตัว")
  .regex(/[0-9]/, "รหัสผ่านต้องมีตัวเลขอย่างน้อย 1 ตัว")
  .regex(/[^A-Za-z0-9]/, "รหัสผ่านต้องมีอักขระพิเศษอย่างน้อย 1 ตัว");

/**
 * Username validation schema
 */
export const usernameSchema = z.string()
  .min(3, "ชื่อผู้ใช้ต้องมีอย่างน้อย 3 ตัวอักษร")
  .max(20, "ชื่อผู้ใช้ต้องไม่เกิน 20 ตัวอักษร")
  .regex(/^[a-zA-Z0-9_]+$/, "ชื่อผู้ใช้ต้องประกอบด้วยตัวอักษร ตัวเลข และ _ เท่านั้น");

/**
 * Transaction validation schema
 */
export const transactionSchema = z.object({
  type: z.enum(["income", "expense"]),
  amount: z.number().positive("จำนวนเงินต้องมากกว่า 0"),
  category: z.string().min(1, "กรุณาระบุหมวดหมู่").max(50, "หมวดหมู่ยาวเกินไป"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "รูปแบบวันที่ไม่ถูกต้อง"),
  description: z.string().max(200, "รายละเอียดยาวเกินไป").optional(),
});

/**
 * Register request schema
 */
export const registerSchema = z.object({
  username: usernameSchema,
  password: passwordSchema,
});

/**
 * Login request schema
 */
export const loginSchema = z.object({
  username: usernameSchema,
  password: z.string().min(1, "กรุณากรอกรหัสผ่าน"),
});
