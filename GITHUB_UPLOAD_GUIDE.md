# คู่มือการอัปโหลดโปรเจกต์ขึ้น GitHub

## ข้อมูลโปรเจกต์

- **ชื่อโปรเจกต์**: Expense Tracker (ระบบบันทึกรายรับรายจ่าย)
- **เทคโนโลยี**: Next.js 16, TypeScript, NextAuth, MySQL, Tailwind CSS
- **ภาษา UI**: ภาษาไทย

## ขั้นตอนการอัปโหลด

### 1. สร้าง Repository บน GitHub

1. เข้าไปที่ [GitHub](https://github.com)
2. คลิกปุ่ม **"+"** ที่มุมขวาบน แล้วเลือก **"New repository"**
3. กรอกข้อมูล:
   - **Repository name**: `expense-tracker` (หรือชื่อที่คุณต้องการ)
   - **Description**: "ระบบบันทึกรายรับรายจ่ายด้วย Next.js และ MySQL"
   - เลือก **Public** หรือ **Private** ตามต้องการ
   - **ไม่ต้องเลือก** "Initialize this repository with a README" (เพราะเรามี README อยู่แล้ว)
4. คลิก **"Create repository"**

### 2. เชื่อมต่อโปรเจกต์กับ GitHub

เปิด Terminal/PowerShell ในโฟลเดอร์โปรเจกต์ (`f:\dev\project AI\test_project`) แล้วรันคำสั่งต่อไปนี้:

```powershell
# ตรวจสอบสถานะ Git
git status

# เพิ่มไฟล์ทั้งหมดเข้า staging area
git add .

# Commit การเปลี่ยนแปลง
git commit -m "Initial commit: Expense Tracker with Thai UI"

# เปลี่ยนชื่อ branch เป็น main (ถ้ายังเป็น master)
git branch -M main

# เชื่อมต่อกับ GitHub repository (แทนที่ YOUR_USERNAME ด้วย username GitHub ของคุณ)
git remote add origin https://github.com/YOUR_USERNAME/expense-tracker.git

# Push โค้ดขึ้น GitHub
git push -u origin main
```

### 3. กรณีต้องการเขียนทับ Repository เดิม

ถ้าคุณมี repository อยู่แล้วและต้องการเขียนทับ:

```powershell
# ลบ remote เดิม (ถ้ามี)
git remote remove origin

# เพิ่ม remote ใหม่
git remote add origin https://github.com/YOUR_USERNAME/expense-tracker.git

# Force push (ระวัง: จะเขียนทับข้อมูลเดิมทั้งหมด)
git push -u origin main --force
```

## ⚠️ สิ่งสำคัญที่ต้องตรวจสอบก่อน Push

### ไฟล์ที่ไม่ควร Push ขึ้น GitHub

ตรวจสอบว่าไฟล์เหล่านี้อยู่ใน `.gitignore` แล้ว (ซึ่งมีอยู่แล้วในโปรเจกต์):

- ✅ `.env` และ `.env.local` - **ไฟล์สำคัญ!** มี database credentials และ secrets
- ✅ `node_modules/` - ไฟล์ dependencies ขนาดใหญ่
- ✅ `.next/` - ไฟล์ build ของ Next.js

### ตรวจสอบว่าไม่มีข้อมูลลับใน Git

```powershell
# ตรวจสอบว่าไฟล์ .env ไม่ถูก track
git status

# ถ้าเห็น .env ใน list ให้ลบออกจาก Git
git rm --cached .env
git rm --cached .env.local
git commit -m "Remove sensitive files"
```

## 📝 ข้อมูลที่ควรเพิ่มใน README

ไฟล์ `README.md` ของคุณควรมีข้อมูล:

- ✅ คำอธิบายโปรเจกต์
- ✅ วิธีการติดตั้ง
- ✅ วิธีการตั้งค่า environment variables
- ✅ วิธีการรันโปรเจกต์
- ⚠️ **อย่าใส่ค่าจริงของ secrets** (เช่น NEXTAUTH_SECRET, database password)

## 🔐 การตั้งค่า Environment Variables

สำหรับคนที่ clone โปรเจกต์ไป ให้สร้างไฟล์ `.env.local` ตามตัวอย่าง:

```env
# Database
DATABASE_URL="mysql://username:password@localhost:3306/expense_tracker"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here"
```

## 📦 คำสั่ง Git ที่ใช้บ่อย

```powershell
# ดูสถานะไฟล์ที่เปลี่ยนแปลง
git status

# เพิ่มไฟล์ทั้งหมด
git add .

# Commit การเปลี่ยนแปลง
git commit -m "คำอธิบายการเปลี่ยนแปลง"

# Push ขึ้น GitHub
git push

# ดึงข้อมูลล่าสุดจาก GitHub
git pull

# ดู commit history
git log --oneline
```

## 🎯 ขั้นตอนสำหรับการอัปเดตโค้ดในอนาคต

```powershell
# 1. ตรวจสอบสถานะ
git status

# 2. เพิ่มไฟล์ที่เปลี่ยนแปลง
git add .

# 3. Commit พร้อมข้อความ
git commit -m "Update: เพิ่มฟีเจอร์ใหม่"

# 4. Push ขึ้น GitHub
git push
```

## 🚀 การ Deploy

หลังจาก push ขึ้น GitHub แล้ว คุณสามารถ deploy ได้ที่:

- **Vercel** (แนะนำสำหรับ Next.js): https://vercel.com
- **Railway**: https://railway.app
- **Render**: https://render.com

## ❓ แก้ปัญหาที่พบบ่อย

### ปัญหา: Authentication failed

```powershell
# ใช้ Personal Access Token แทนรหัสผ่าน
# สร้าง token ที่: GitHub → Settings → Developer settings → Personal access tokens
```

### ปัญหา: Repository already exists

```powershell
# ใช้ force push (ระวัง: จะลบข้อมูลเดิม)
git push -u origin main --force
```

### ปัญหา: Large files

```powershell
# ตรวจสอบไฟล์ขนาดใหญ่
git ls-files --others --ignored --exclude-standard

# เพิ่มเข้า .gitignore แล้ว commit ใหม่
```

## 📞 ติดต่อ

หากมีปัญหาหรือข้อสงสัย สามารถสร้าง Issue ใน GitHub repository ได้เลยครับ

---

**หมายเหตุ**: อย่าลืมเปลี่ยน `YOUR_USERNAME` เป็น username GitHub ของคุณจริงๆ นะครับ!
