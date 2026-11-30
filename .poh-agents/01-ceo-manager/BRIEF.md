# Test-01

# บริบทและเป้าหมาย
สร้างเว็บแอปพลิเคชัน **Personal Expense & Budget Tracker (เว็บจัดการรายรับ-รายจ่ายส่วนตัว)** แบบ Full-Stack ขนาดกะทัดรัดที่ใช้งานได้จริงครบวงจร เพื่อทดสอบการทำงานร่วมกันของพนักงานทุกตำแหน่งตั้งแต่การวางแผน ออกแบบสถาปัตยกรรม ออกแบบหน้าตา พัฒนา Frontend/Backend ทดสอบ QA ตรวจสอบภาพ Visual ไปจนถึงการส่งมอบ Release

# ขอบเขตงานที่ต้องทำ (Core Features)
1. **แดชบอร์ดสรุปยอด (KPI Summary Cards):** แสดงการ์ด 3 ใบ ได้แก่ **รายรับรวม (Total Income)**, **รายจ่ายรวม (Total Expense)** และ **ยอดคงเหลือสุทธิ (Net Balance)** อัปเดตอัตโนมัติทันทีที่มีการเพิ่มหรือลบรายการ
2. **ฟอร์มบันทึกรายการ (Add Transaction Form):** รองรับการกรอกชื่อรายการ (`title`), จำนวนเงิน (`amount > 0`), ประเภท (`income` หรือ `expense`), และหมวดหมู่ (`Food`, `Transport`, `Bills`, `Salary`, `Other`) พร้อมตรวจสอบความถูกต้องของข้อมูลทั้งฝั่งหน้าบ้านและหลังบ้าน
3. **ตาราง/รายการธุรกรรมและการกรอง (Transaction List & Filter):**
   - แสดงรายการล่าสุดพร้อมป้ายบอกประเภท/หมวดหมู่และปุ่มลบรายการ (`Delete`)
   - มีปุ่มกรองรายการตามประเภท (`All`, `Income`, `Expense`)
   - มีข้อมูลตัวอย่างเริ่มต้น (Seed Data) 3–4 รายการ เพื่อให้เปิดเว็บครั้งแรกเห็นข้อมูลจริงทันที และต้องแสดงข้อความ Empty State อย่างเรียบร้อยหากลบจนหมด

# ข้อกำหนดด้านเทคนิค (Architecture & Backend)
- ใช้ **Node.js ESM (`server.mjs`)** แบบ Zero Heavy Database (เก็บข้อมูลในหน่วยความจำพร้อม Seed Data เริ่มต้น หรือไฟล์ JSON ภายในโปรเจกต์) และเสิร์ฟไฟล์หน้าบ้านจากโฟลเดอร์ `public/`
- ออกแบบ `API_CONTRACT.json` และสร้าง REST API ให้ครบ 4 เส้นทาง:
  - `GET /api/transactions` (รองรับ query filter `?type=income|expense`)
  - `GET /api/summary` (คืนค่า `totalIncome`, `totalExpense`, `netBalance`, `count`)
  - `POST /api/transactions` (คืน `201` เมื่อสำเร็จ และ `400` พร้อมข้อความ error เมื่อข้อมูลไม่ถูกต้อง)
  - `DELETE /api/transactions/:id` (คืน `200`/`204` เมื่อสำเร็จ และ `404` เมื่อไม่พบรายการ)
- ตั้งค่า `"build"` script ใน `package.json` เป็นคำสั่ง Non-Blocking ที่จบด้วย `exit 0` เสมอ (ห้ามสั่งรันเซิร์ฟเวอร์ค้างใน `build`)
- เขียน Automated API Tests (`*.test.mjs`) ครอบคลุมครบทุก Endpoint โดยใช้ Ephemeral Port (`0`) เพื่อไม่ให้ชนพอร์ต

# ข้อกำหนดด้าน UI/UX (Design & Frontend)
- โทนสี **Modern Dark Dashboard** สะอาดตา คอนทราสต์อ่านง่าย กำหนดสีและขนาดตัวอักษรชัดเจนใน `DESIGN_TOKENS.json`
- แยกไฟล์หน้าบ้านใน `public/` ได้แก่ `public/index.html`, `public/styles.css`, และ `public/app.js` โดยทุก Asset ที่อ้างใน HTML ต้องมีอยู่จริง (ห้ามเกิด HTTP 404) และทุก ID/Selector ใน JS ต้องตรงกับ HTML พร้อมเขียน Defensive JS (`DOMContentLoaded`, null-check, `try/catch`)
- รองรับ **Responsive เต็มรูปแบบ**:
  - **Desktop (`1440px`):** `h1` ขนาด `48px`, `body` ขนาด `16px`, KPI Cards เรียงแนวนอน 3 คอลัมน์
  - **Mobile (`390px`):** `h1` ขนาด `32px`, KPI Cards เรียงแนวตั้ง 1 คอลัมน์ (`grid-template-columns: 1fr`), และต้องไม่มี Horizontal Overflow (`scrollWidth <= viewportWidth`)

# เกณฑ์การตรวจสอบและส่งมอบ (QA, Visual & DevOps)
- **QA:** ผ่านทั้ง Build, API Automated Tests และ Dev Server Smoke Check ครบทุก Endpoint
- **Visual Reviewer:** ตรวจผ่าน Deterministic Audit ทั้ง `1440px` และ `390px` (0 console errors, 0 404 assets, 0 overflow, คอนทราสต์และขนาดฟอนต์ตรงสเปก)
- **DevOps:** จัดทำ `README.md` อธิบายวิธีติดตั้งและรันใช้งาน พร้อม `.gitignore` ที่สะอาดเรียบร้อย

# ข้อจำกัด
- ห้ามใช้ Framework หรือ Database ภายนอกที่ต้องติดตั้งซับซ้อน (ใช้ Node.js มาตรฐาน + Vanilla HTML/CSS/JS เท่านั้น)
- แยกหน้าที่ไฟล์ชัดเจน: Frontend แก้เฉพาะ `public/**` และ Backend แก้เฉพาะฝั่งเซิร์ฟเวอร์/เทสต์/package.json
