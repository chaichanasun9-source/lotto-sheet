# ใบเรียงเบอร์ (ผลสลากกินแบ่งรัฐบาลงวดล่าสุด)

เว็บหน้าเดียว (Zero-dependency PWA) แสดงผล **ใบเรียงเบอร์งวดล่าสุดเท่านั้น** ไม่มีโฆษณา ไม่มีเมนูยุ่งยาก ตัวหนังสือใหญ่ อ่านง่าย พร้อมปุ่ม **บันทึกรูปลงแกลเลอรี** ในปุ่มเดียว

## โครงสร้างไฟล์
- `index.html` — หน้าเว็บใบเรียงเบอร์ + ปุ่มบันทึกรูป PNG และรีเฟรช
- `data/latest.json` — ผลสลากงวดล่าสุด (ดึงจาก API ทางการ `glo.or.th`)
- `scripts/update_lotto.mjs` — สคริปต์อัปเดตผลสลาก (ใช้ Node.js เปล่า ไม่ต้องลงแพ็กเกจ)
- `.github/workflows/update-lotto.yml` — อัปเดตผลอัตโนมัติบน GitHub Actions ทุกวันหวยออก (16:00–17:30 น.)
- `manifest.json` + `icon.svg` — สำหรับกด **เพิ่มลงในหน้าจอหลัก (Add to Home screen)**

## วิธีเปิดใช้งานฟรีบน GitHub Pages (ทำครั้งเดียวจบ)
1. สร้าง Repo ใหม่บน GitHub แล้วอัปโหลดโฟลเดอร์นี้ทั้งหมดขึ้นไป (รวมโฟลเดอร์ `.github/`)
2. ไปที่ **Settings → Pages → Source: Deploy from a branch** → เลือก `main` / `/ (root)` แล้วกด Save
3. ไปที่ **Settings → Actions → General → Workflow permissions** → เลือก **Read and write permissions** (เพื่อให้บอทอัปเดต `data/latest.json` ได้เองทุกงวด)
4. เปิดลิงก์ `https://<username>.github.io/<repo>/` บน **Chrome ในแท็บเล็ตของคุณยาย** → แตะจุด 3 จุด → **เพิ่มลงในหน้าจอหลัก** → จะได้ไอคอน **“ใบเรียงเบอร์”** พร้อมใช้งานทันทีครับ!

## ทดสอบอัปเดตผลในเครื่อง
```bash
node scripts/update_lotto.mjs
```
