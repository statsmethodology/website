# STATSMETHODOLOGY

เว็บไซต์บริการปรึกษางานวิจัย วิทยานิพนธ์ IS ระดับปริญญาตรี–โท–เอก และวิเคราะห์ข้อมูลทางสถิติ (SPSS, AMOS, EVIEWS, STATA) ทั้งภาษาไทยและภาษาอังกฤษ

## วิธีอัปโหลดขึ้น GitHub Pages และเผยแพร่ทันที (Instant Publish)

### วิธีที่ 1: เผยแพร่อัตโนมัติด้วย GitHub Actions (แนะนำ)
1. สร้าง Repository ใหม่บน GitHub และอัปโหลดไฟล์ทั้งหมดในโปรเจกต์นี้ขึ้นไปที่ branch `main`
2. ไปที่ **Settings → Pages** ใน Repository ของคุณ
3. ในหัวข้อ **Build and deployment → Source** เลือก **GitHub Actions**
4. ระบบจะรัน workflow `.github/workflows/deploy.yml` เพื่อ Build และเผยแพร่เว็บไซต์ให้โดยอัตโนมัติภายใน ~1 นาที

### วิธีที่ 2: Build ด้วยตัวเองแล้วอัปโหลดโฟลเดอร์ `dist`
```bash
npm install
npm run build
```
ไฟล์เว็บไซต์สำเร็จรูปทั้งหมดจะอยู่ในโฟลเดอร์ `dist/` ซึ่งตั้งค่า `base: './'` ไว้เรียบร้อยแล้ว สามารถนำไปวางบน GitHub Pages, Netlify, Cloudflare Pages หรือ Vercel ได้ทันที
