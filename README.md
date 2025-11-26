# Personal Expense Tracker (ระบบบันทึกรายรับ-รายจ่ายส่วนตัว)

โปรเจกต์นี้คือเว็บแอปพลิเคชันสำหรับบันทึกรายรับ-รายจ่ายส่วนตัว พัฒนาโดยใช้ Next.js, MySQL และ Tailwind CSS เน้นความสวยงามและการใช้งานที่ง่าย รองรับการแสดงผลบนมือถือ (Responsive)

## 🛠️ เทคโนโลยีที่ใช้ (Tech Stack)

- **Frontend Framework**: [Next.js](https://nextjs.org/) (วางแผนใช้เวอร์ชันล่าสุดที่เสถียร หรือ 16.0.4 ตามที่ระบุหากรองรับ)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (เพื่อความสวยงามและ Responsive)
- **Database**: MySQL
- **Database Management**: phpMyAdmin
- **Database Driver**: mysql2 (ใช้เขียน SQL Query โดยตรง)
- **Authentication**: NextAuth.js หรือ Custom Session

## ✨ ฟีเจอร์หลัก (Features)

1.  **ระบบสมาชิก (Authentication)**
    - เข้าสู่ระบบ (Login)
    - ออกจากระบบ (Logout)
    - สมัครสมาชิก (Register)
2.  **จัดการรายการ (CRUD Transactions)**
    - ดูรายการรายรับ-รายจ่าย (Read)
    - เพิ่มรายการใหม่ (Create)
    - แก้ไขรายการ (Update)
    - ลบรายการ (Delete)
3.  **แดชบอร์ด (Dashboard)**
    - แสดงยอดเงินคงเหลือ (Balance)
    - สรุปรายรับและรายจ่ายรวม
    - แสดงรายการล่าสุด

## 🗂️ ออกแบบฐานข้อมูล (Database Schema)

ระบบจะใช้ฐานข้อมูล MySQL โดยมีตารางหลักดังนี้:

### 1. ตาราง `users` (เก็บข้อมูลผู้ใช้งาน)

| Column       | Type         | Description                 |
| ------------ | ------------ | --------------------------- |
| `id`         | INT (PK)     | รหัสผู้ใช้ (Auto Increment) |
| `username`   | VARCHAR(50)  | ชื่อผู้ใช้ (ต้องไม่ซ้ำ)     |
| `password`   | VARCHAR(255) | รหัสผ่าน (เข้ารหัส Hash)    |
| `created_at` | DATETIME     | วันที่สมัครสมาชิก           |

### 2. ตาราง `transactions` (เก็บรายการรับ-จ่าย)

| Column        | Type          | Description                               |
| ------------- | ------------- | ----------------------------------------- |
| `id`          | INT (PK)      | รหัสรายการ                                |
| `user_id`     | INT (FK)      | รหัสผู้ใช้เจ้าของรายการ                   |
| `type`        | ENUM          | ประเภท ('income', 'expense')              |
| `amount`      | DECIMAL(10,2) | จำนวนเงิน                                 |
| `category`    | VARCHAR(50)   | หมวดหมู่ (เช่น อาหาร, เดินทาง, เงินเดือน) |
| `date`        | DATE          | วันที่ทำรายการ                            |
| `description` | TEXT          | รายละเอียดเพิ่มเติม (ถ้ามี)               |
| `created_at`  | DATETIME      | วันที่บันทึกข้อมูล                        |

## 🚀 การติดตั้งและรันโปรเจกต์ (Installation)

1.  **Clone โปรเจกต์**

    ```bash
    git clone <repository-url>
    cd personal-expense-tracker
    ```

2.  **ติดตั้ง Dependencies**

    ```bash
    npm install
    ```

3.  **ตั้งค่าฐานข้อมูล**

    - สร้างฐานข้อมูลชื่อ `expense_tracker` ใน phpMyAdmin
    - นำเข้าไฟล์ SQL (ถ้ามี) หรือสร้างตารางตาม Schema ด้านบน
    - แก้ไขไฟล์ `.env` เพื่อตั้งค่าการเชื่อมต่อ:
      ```env
      DB_HOST=localhost
      DB_USER=root
      DB_PASSWORD=
      DB_NAME=expense_tracker
      ```

4.  **รันโปรเจกต์**
    ```bash
    npm run dev
    ```
    เปิดเบราว์เซอร์ไปที่ `http://localhost:3000`

## 📂 โครงสร้างไฟล์ (Folder Structure)

```
/app
  /api          # API Routes สำหรับ CRUD และ Auth
  /components   # UI Components (Navbar, Card, Modal)
  /lib          # Database connection (db.js)
  /login        # หน้า Login
  /dashboard    # หน้าหลักแสดงรายการ
/public         # รูปภาพและไฟล์ Static
```
