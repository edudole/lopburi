LP360 FAST V5.1 — Lopburi (2026-12-18)
เว็บไซต์ฉบับเต็มจาก lopburi.zip ไม่ใช่ Patch บางไฟล์
รวมหน้าแรกจริง 30 หน้า และ User 27 หน้า ตามรายการเดิม
อำเภอ: index.html
ตำบล/ศูนย์: bangkhanmak, bankhoi, donpho, khaophrangam, khaosamyot,
khaosamyot2, khokkrathiam, khoklamphan, khoktum, kokko, kongthanu,
ngiorai, nikomsangtoneng, patan, phokaoton, photru, phrommat, sikhlong,
special-ed, talung, thahin, thaitalat, thakhae, thalechupsorn-mueanglopburi,
thalechupsorn, thanonyai, thasala
ห้องสมุด: librarylopburi1, librarylopburi2
User: user/1.html ถึง user/27.html

การติดตั้ง
1. สำรอง Repository เดิมไว้ก่อน
2. แตก ZIP แล้วนำไฟล์ทั้งหมดภายใน ZIP ไปวางทับในโฟลเดอร์ Repository เดิม
   รวม .github ด้วย ไม่ต้องลบโฟลเดอร์ .git ของ GitHub Desktop
   โฟลเดอร์ library เดิมที่เป็นห้องสมุดตัวอย่าง ไม่อยู่ใน ZIP นี้
   หากยังอยู่จากการวางทับ จะถูกกันออกจาก Pages deployment โดย workflow
   สามารถย้ายออกหลังสำรองข้อมูลได้ (คง librarylopburi1/librarylopburi2 ไว้)
3. กรอก URL ใหม่ใน sites-config.js จุดเดียว
   USER_PAGES: EXEC_URL ของ 1–27
   SITES.district: MAIN_EXEC_URL ของ Module3 Admin, STUDENT_PROFILE_EXEC_URL ของระบบนักศึกษา
   SITES ของตำบล/ศูนย์: MAIN_EXEC_URL ของ Module3 ITW,
   STUDENT_PROFILE_EXEC_URL ของระบบนักศึกษาของแต่ละแห่ง
   librarylopburi1/librarylopburi2: MAIN_EXEC_URL ของ Library แต่ละแห่ง
   AUX_EXEC_URLS: หน้า iframe เพิ่มเติมที่เดิมมี URL ฝังอยู่ (ถ้าใช้งาน)
   BACKOFFICE_EXEC_URL ใช้ร่วมกันสำหรับ logi2569.html และ info.html (mode=dbadmin)
   PROFILE_EXEC_URL สำหรับ ex.html; LOGIN009_EXEC_URL, LOGIN512_EXEC_URL,
   SUPERADMIN_EXEC_URL, PAGE_458753_EXEC_URL ตามชื่อหน้า
   LIBRARY_QUIZ_EXEC_URL และ LIBRARY_CLASSROOM_EXEC_URL สำหรับ quiz/classroom ของห้องสมุด
   รายการเพิ่มเติมเหล่านี้เคยใช้ URL ร่วมกันหลายหน้า จึงย้ายมาไว้ที่ส่วนกลาง
   หากต้องการเปลี่ยนให้แตกต่างกันแต่ละศูนย์ ต้องกำหนด mapping เพิ่มเติม
4. ตั้งค่า Settings > Pages > Build and deployment > Source: GitHub Actions
5. Commit และ Push branch main; เปิด Actions ดู LP360 FAST V5.1 - Publish Pages
   workflow เดิม update-line-seo.yml ถูกแทนด้วยการตรวจ SEO แบบ manual เท่านั้น
   เพื่อไม่ให้ commit อัตโนมัติมาชนกับการ deploy รุ่นใหม่
6. หากยังไม่ได้กรอก URL จะไม่มี Snapshot และหน้าเว็บ/User จะไม่แสดงข้อมูลจากชีต
   จะมีข้อความแจ้งให้ตั้งค่า; GitHub Actions ยังสามารถ Build ได้แม้ URL ว่างทั้งหมด
7. ต้องใช้ /exec ที่ deploy Apps Script และรองรับ public API ของ FAST V4/V5.1
   ชุดนี้เป็นเว็บไซต์ GitHub เท่านั้น ไม่ได้เปลี่ยน Apps Script ให้โดยอัตโนมัติ

หลักการ FAST V5.1 ตามคลองหลวง
- Published Snapshot และ CSS prepaint สำหรับ Hero, ชื่อสถานศึกษา, Template/ธีมและข้อความ
- แสดงหน้าโดยไม่รอ API ทั้งหมด และตรวจข้อมูลสดเบื้องหลังหนึ่งรอบ
  images, aboutPages, uicritical, news, boss แบบจำกัด 2 คำขอพร้อมกัน
- เมื่ออ่านข้อมูลใหม่ไม่สำเร็จจะคง Snapshot เดิม; อาจเห็นข้อมูลเก่าชั่วครู่จนข้อมูลใหม่มาถึง
- ดึงข้อมูลเบื้องหลังสำหรับส่วนล่าง; รักษาโครงเนื้อหาเดิมรวม ผอ., TOP 3, รายการ User ของอำเภอ
- แยกแคชของแต่ละเว็บไซต์และตาม /exec ใหม่; ผู้ดูแลต้องลงชื่อเข้าใช้อีกครั้ง
- ไม่มี URL /exec จริงจากชุดเดิมในไฟล์เว็บไซต์; คงชื่อ, SEO, ไอคอน, CNAME เดิม
- Snapshot สร้างโดย GitHub Actions หลังกรอก URL และตามรอบ schedule; ไม่ต้องฝัง GitHub Token ในเว็บ

ผลตรวจสอบ
- 30 หน้าแรก และ User 27 หน้า
- ตรวจ JavaScript syntax ทั้งหมด (ไฟล์ไม่ซ้ำ), การอ้างอิง JS/CSS หน้าแรก/User
- Build โดย URL ว่างทั้งหมดสำเร็จ (ไม่มีการเรียก API)
- Mock Snapshot build 30/30, ทดสอบ hybrid refresh ทั้งสามประเภท, API ล้มเหลว, ไม่มี Snapshot และ admin
- ยังไม่ได้ deploy จริงหรือวัดเวลาเปิดเว็บจริง เนื่องจาก URL ใหม่ยังไม่ถูกกำหนด
- ทดสอบแสดงผลเต็มเบราว์เซอร์ไม่ได้ เนื่องจาก Chromium executable ไม่พร้อม
