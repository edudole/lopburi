/* LP360 central site configuration
 * แก้ URL /exec หลักของทุกเว็บไซต์ และ Student Profile เฉพาะเว็บไซต์ที่ใช้งาน ที่ไฟล์นี้ไฟล์เดียว
 * FAST V5.1 — อำเภอ 1 + ตำบล/ศูนย์ 27 + ห้องสมุด 2 + User 27
 * เว้น URL /exec ทั้งหมดเพื่อกรอก deployment ใหม่
 */
(() => {
  'use strict';
  // ===== Global shared icon =====
  // แก้ URL รูปที่นี่จุดเดียว แล้วใช้ร่วมกันกับเว็บอำเภอ/ตำบล/ห้องสมุด และ /user/*.html
  const GLOBAL_ICON_URL = 'https://static.wixstatic.com/media/a503e5_55b0959c5ce64be9bc2e8cb06ad4fcd0~mv2.png';

  // ===== User iframe pages =====
  // เพิ่มไฟล์ใหม่: copy /user/1.html -> /user/2.html แล้วเพิ่ม entry "2" ที่นี่
  // User 1-27: ใส่ EXEC_URL เมื่อพร้อมใช้งาน; หากว่างจะแสดงข้อความแจ้งให้กำหนดค่า
  const USER_PAGES = Object.freeze({
    '1': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbz2xYJTCVoMa84XrTfpPCR9yNWivEGrBMTYDXlH_3j_nijo0VPDpEmSSSNATwU6Qb7j/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลโคกลำพาน',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลโคกลำพาน'
    }),
    '2': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbytXKjXR7Pg17hs_3wyVj43K5iflBR5VDv8QYZ7I_dK342v_-SYgDXil-PTYmKXSk52QA/exec',
      SEO_TITLE: 'ศกร.ระดับคำบลเขาสามยอด2',
      SEO_DESCRIPTION: 'ศกร.ระดับคำบลเขาสามยอด2'
    }),
    '3': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbzKOU9BMJzqrFh7mtHKutXuO0rRS306t1GrznCcFauVGE3AsPEQLuanm6RI4fprgOwEiQ/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลกกโก',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลกกโก'
    }),
    '4': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbxf0dGFyPTpYTIlq66u5z9YXmLcqCK2kxb6CtWFHE7ledjf34W5bSUkaIFKdJH_BFA6/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลสี่คลอง',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลสี่คลอง'
    }),
    '5': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbwrd4tb0Zo0z64023JGRnr22igqAoJwTuK4ciTKa-MzwDJiKIWpA4kRkTQSeMUZlfcN/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลโก่งธนู',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลโก่งธนู'
    }),
    '6': Object.freeze({
      EXEC_URL: '',
      SEO_TITLE: 'ศกร.ระดับตำบลเขาพระงาม',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลเขาพระงาม'
    }),
    '7': Object.freeze({
      EXEC_URL: '',
      SEO_TITLE: 'ศกร.ระดับตำบลเขาสามยอด',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลเขาสามยอด'
    }),
    '8': Object.freeze({
      EXEC_URL: '',
      SEO_TITLE: 'ศกร.ระดับตำบลโคกกะเทียม',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลโคกกะเทียม'
    }),
    '9': Object.freeze({
      EXEC_URL: '',
      SEO_TITLE: 'ศกร.ระดับตำบลโพธิ์เก้าต้น',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลโพธิ์เก้าต้น'
    }),
    '10': Object.freeze({
      EXEC_URL: '',
      SEO_TITLE: 'ศกร.ระดับตำบลโคกตูม',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลโคกตูม'
    }),
    '11': Object.freeze({
      EXEC_URL: '',
      SEO_TITLE: 'ศกร.ท่าศาลา',
      SEO_DESCRIPTION: 'ศกร.ท่าศาลา'
    }),
    '12': Object.freeze({
      EXEC_URL: '',
      SEO_TITLE: 'ศกร.ระดับตำบลดอนโพธิ์',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลดอนโพธิ์'
    }),
    '13': Object.freeze({
      EXEC_URL: '',
      SEO_TITLE: 'ศกร.ระดับตำบลท่าแค',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลท่าแค'
    }),
    '14': Object.freeze({
      EXEC_URL: '',
      SEO_TITLE: 'ศกร.ระดับตำบลบางขันหมาก',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลบางขันหมาก'
    }),
    '15': Object.freeze({
      EXEC_URL: '',
      SEO_TITLE: 'ศกร.ระดับตำบลป่าตาล',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลป่าตาล'
    }),
    '16': Object.freeze({
      EXEC_URL: '',
      SEO_TITLE: 'ศกร.ระดับตำบลท่าหิน',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลท่าหิน'
    }),
    '17': Object.freeze({
      EXEC_URL: '',
      SEO_TITLE: 'ศกร.ระดับตำบลถนนใหญ่',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลถนนใหญ่'
    }),
    '18': Object.freeze({
      EXEC_URL: '',
      SEO_TITLE: 'ศกร.ระดับตำบลนิคมสร้างตนเอง',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลนิคมสร้างตนเอง'
    }),
    '19': Object.freeze({
      EXEC_URL: '',
      SEO_TITLE: 'ศกร.ระดับตำบลบ้านข่อย',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลบ้านข่อย'
    }),
    '20': Object.freeze({
      EXEC_URL: '',
      SEO_TITLE: 'ศกร.ระดับตำบลตะลุง',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลตะลุง'
    }),
    '21': Object.freeze({
      EXEC_URL: '',
      SEO_TITLE: 'ศกร.ระดับตำบลพรหมมาสตร์',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลพรหมมาสตร์'
    }),
    '22': Object.freeze({
      EXEC_URL: '',
      SEO_TITLE: 'ศกร.ระดับตำบลทะเลชุบศร',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลทะเลชุบศร'
    }),
    '23': Object.freeze({
      EXEC_URL: '',
      SEO_TITLE: 'ศกร.ระดับตำบลท้ายตลาด',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลท้ายตลาด'
    }),
    '24': Object.freeze({
      EXEC_URL: '',
      SEO_TITLE: 'ศกร.ระดับตำบลงิ้วราย',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลงิ้วราย'
    }),
        '25': Object.freeze({
      EXEC_URL: '',
      SEO_TITLE: 'ศกร.ระดับตำบลโพธิ์ตรุ',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลโพธิ์ตรุ'
    }),
        '26': Object.freeze({
      EXEC_URL: '',
      SEO_TITLE: 'ศกร.ระดับตำบลทะเลชุบศร',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลทะเลชุบศร'
    }),
    '27': Object.freeze({
      EXEC_URL: '',
      SEO_TITLE: 'ครูผู้สอนคนพิการ',
      SEO_DESCRIPTION: 'ครูผู้สอนคนพิการ'
    })
  });

  const SITES = Object.freeze({
    district: Object.freeze({
      SITE_TYPE: 'DISTRICT',
      SEO_TITLE: "เว็บไซต์ สกร.ระดับอำเภอเมืองลพบุรี",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์ส่งเสริมการเรียนรู้ระดับอำเภอเมืองลพบุรี",
      MAIN_EXEC_URL: 'https://script.google.com/macros/s/AKfycbz-UQIvh4DDTrq60ZNuJVZDUAXtOBWxdJ0eS8OeaGZuuFEtohEcZtKvyLXQOUrv-JXgVg/exec',
      STUDENT_PROFILE_EXEC_URL: 'https://script.google.com/macros/s/AKfycbzTMLwTEQHi7_NbEiSmt7DyfU-cJdpm4TVq-O8VDtPs60IuneCUcBpDqHkWApjpJ48/exec',
      CACHE_PREFIX: 'LP360:DISTRICT:ROOT:'
    }),
    "thalechupsorn": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลทะเลชุบศร",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: "LP360:TAMBOL:THALECHUPSORN:"
    }),
    "khoktum": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลโคกตูม",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: "LP360:TAMBOL:KHOKTUM:"
    }),
    "khaosamyot": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลเขาสามยอด",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: "LP360:TAMBOL:KHAOSAMYOT:"
    }),
    "bankhoi": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลบ้านข่อย",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: "LP360:TAMBOL:BANKHOI:"
    }),
    "thasala": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลท่าศาลา",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: "LP360:TAMBOL:THASALA:"
    }),
    "thanonyai": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลถนนใหญ่",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: "LP360:TAMBOL:THANONYAI:"
    }),
    "ngiorai": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลงิ้วราย",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: "LP360:TAMBOL:NGIORAI:"
    }),
    "khoklamphan": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลโคกลำพาน",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbzVESG6ro4glm24VWsOxU88EyipgJAt1wc02IrWywbr2tDvTCeBobRr_QumiPSPbEXW/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbz2xYJTCVoMa84XrTfpPCR9yNWivEGrBMTYDXlH_3j_nijo0VPDpEmSSSNATwU6Qb7j/exec",
      CACHE_PREFIX: "LP360:TAMBOL:KHOKLAMPHAN:"
    }),
    "kokko": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลกกโก",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbzhwhKq5ihAx2_BKbgFMs7VgdjGtTA3aelpdoE3AZf4ACZYzQ58IV7CL58vyATFNfLe/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbzKOU9BMJzqrFh7mtHKutXuO0rRS306t1GrznCcFauVGE3AsPEQLuanm6RI4fprgOwEiQ/exec",
      CACHE_PREFIX: "LP360:TAMBOL:KOKKO:"
    }),
    "talung": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลตะลุง",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: "LP360:TAMBOL:TALUNG:"
    }),
    "patan": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลป่าตาล",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: "LP360:TAMBOL:PATAN:"
    }),
    "khaosamyot2": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลเขาสามยอด 2",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbxzDsbvymcju5FoIGWpR9DQK4ePzfL_gLU7yQ-nNvIQel83BEHZ1fJbGPFQkXH5k8cn/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbytXKjXR7Pg17hs_3wyVj43K5iflBR5VDv8QYZ7I_dK342v_-SYgDXil-PTYmKXSk52QA/exec",
      CACHE_PREFIX: "LP360:TAMBOL:KHAOSAMYOT2:"
    }),
    "thakhae": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลท่าแค",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: "LP360:TAMBOL:THAKHAE:"
    }),
    "photru": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลโพธิ์ตรุ",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: "LP360:TAMBOL:PHOTRU:"
    }),
    "bangkhanmak": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลบางขันหมาก",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: "LP360:TAMBOL:BANGKHANMAK:"
    }),
    "phokaoton": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลโพธิ์เก้าต้น",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: "LP360:TAMBOL:PHOKAOTON:"
    }),
    "thahin": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลท่าหิน",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: "LP360:TAMBOL:THAHIN:"
    }),
    "nikomsangtoneng": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลนิคมสร้างตนเอง",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: "LP360:TAMBOL:NIKOMSANGTONENG:"
    }),
    "khokkrathiam": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลโคกกะเทียม",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: "LP360:TAMBOL:KHOKKRATHIAM:"
    }),
    "khaophrangam": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลเขาพระงาม",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: "LP360:TAMBOL:KHAOPHRANGAM:"
    }),
    "phrommat": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลพรหมมาสตร์",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: "LP360:TAMBOL:PHROMMAT:"
    }),
    "thaitalat": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลท้ายตลาด",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: "LP360:TAMBOL:THAITALAT:"
    }),
    "sikhlong": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลสี่คลอง",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbyf2PqfH_3QBn2phu41IPCN3tXgHjTGVZ8Dy8eSq9QMforUq7WEXmoVFCNWLFcafB9xDg/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbxf0dGFyPTpYTIlq66u5z9YXmLcqCK2kxb6CtWFHE7ledjf34W5bSUkaIFKdJH_BFA6/exec",
      CACHE_PREFIX: "LP360:TAMBOL:SIKHLONG:"
    }),
    "thalechupsorn-mueanglopburi": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลทะเลชุบศร(เทศบาลเมืองลพบุรี)",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: "LP360:TAMBOL:THALECHUPSORN-MUEANGLOPBURI:"
    }),
    "special-ed": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ครูผู้สอนคนพิการ",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: "LP360:TAMBOL:SPECIAL-ED:"
    }),
    "donpho": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลดอนโพธิ์",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "",
      STUDENT_PROFILE_EXEC_URL: "",
      CACHE_PREFIX: "LP360:TAMBOL:DONPHO:"
    }),
    "kongthanu": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลโก่งธนู",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbxPHjkWJ767YyqM9EoekNg7IQ2yg9uDG0MeyfN19jyJNmTRQ6vvjFEyz0A53d7Vxc9I/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbwrd4tb0Zo0z64023JGRnr22igqAoJwTuK4ciTKa-MzwDJiKIWpA4kRkTQSeMUZlfcN/exec",
      CACHE_PREFIX: "LP360:TAMBOL:KONGTHANU:"
    }),
    librarylopburi1: Object.freeze({
      SITE_TYPE: 'LIBRARY',
      SEO_TITLE: 'ห้องสมุดประชาชนจังหวัดลพบุรี',
      SEO_DESCRIPTION: 'ห้องสมุดประชาชนจังหวัดลพบุรี',
      MAIN_EXEC_URL: '',
      CACHE_PREFIX: 'LP360:LIBRARY:LOPBURI1:'
    }),
    librarylopburi2: Object.freeze({
      SITE_TYPE: 'LIBRARY',
      SEO_TITLE: 'ห้องสมุดประชาชน เฉลิมราชกุมารี อําเภอเมืองลพบุรี',
      SEO_DESCRIPTION: 'ห้องสมุดประชาชน เฉลิมราชกุมารี อําเภอเมืองลพบุรี',
      MAIN_EXEC_URL: '',
      CACHE_PREFIX: 'LP360:LIBRARY:LOPBURI2:'
    }),
  });

  // URL เพิ่มเติมของหน้า iframe เดิม (เฉพาะกรณีใช้งาน)
  // info.html ใช้ BACKOFFICE_EXEC_URL และ mode=dbadmin โดยอัตโนมัติ
  const AUX_EXEC_URLS = Object.freeze({
    LOGIN009_EXEC_URL: '',
    LOGIN512_EXEC_URL: '',
    BACKOFFICE_EXEC_URL: '',
    SUPERADMIN_EXEC_URL: '',
    PROFILE_EXEC_URL: '',
    PAGE_458753_EXEC_URL: '',
    LIBRARY_QUIZ_EXEC_URL: '',
    LIBRARY_CLASSROOM_EXEC_URL: '',
  });

  function detectSiteKey() {
    const script = document.currentScript;
    let basePath = '/';
    try {
      if (script && script.src) basePath = new URL('.', script.src).pathname;
    } catch (_) {}
    let path = location.pathname || '/';
    if (path.startsWith(basePath)) path = path.slice(basePath.length);
    path = path.replace(/^\/+/, '');
    const first = (path.split('/')[0] || '').toLowerCase();
    if (first && Object.prototype.hasOwnProperty.call(SITES, first)) return first;
    return 'district';
  }

  const SITE_KEY = detectSiteKey();
  const site = SITES[SITE_KEY] || SITES.district;
  // Isolate data/theme/login caches from previous deployments.
  function endpointFingerprint(value) {
    let hash = 2166136261;
    for (let i = 0; i < value.length; i++) { hash ^= value.charCodeAt(i); hash = Math.imul(hash, 16777619); }
    return (hash >>> 0).toString(36);
  }
  const runtimePrefix = site.CACHE_PREFIX + 'V51:' + endpointFingerprint(String(site.MAIN_EXEC_URL || '') + '|' + String(site.STUDENT_PROFILE_EXEC_URL || '')) + ':';
  const cfg = Object.freeze({
    SITE_KEY,
    SITE_TYPE: site.SITE_TYPE,
    SEO_TITLE: site.SEO_TITLE || '',
    SEO_DESCRIPTION: site.SEO_DESCRIPTION || '',
    EXEC_URL: site.MAIN_EXEC_URL,
    API_URL: site.MAIN_EXEC_URL,
    MAIN_EXEC_URL: site.MAIN_EXEC_URL,
    STUDENT_PROFILE_EXEC_URL: site.STUDENT_PROFILE_EXEC_URL || '',
    CACHE_PREFIX: runtimePrefix,
    BASE_CACHE_PREFIX: site.CACHE_PREFIX,
    GLOBAL_ICON_URL: GLOBAL_ICON_URL
  });

  function applyGlobalIcon_() {
    if (!GLOBAL_ICON_URL || !document || !document.head) return;
    const defs = [
      ['icon', 'image/png'],
      ['shortcut icon', 'image/png'],
      ['apple-touch-icon', ''],
      ['apple-touch-icon-precomposed', '']
    ];
    defs.forEach(([rel, type]) => {
      let el = document.head.querySelector('link[data-lp360-global-icon="' + rel + '"]');
      if (!el) {
        el = document.createElement('link');
        el.rel = rel;
        el.setAttribute('data-lp360-global-icon', rel);
        document.head.appendChild(el);
      }
      if (type) el.type = type;
      el.href = GLOBAL_ICON_URL;
    });
  }

  window.LP360_AUX_EXEC_URLS = AUX_EXEC_URLS;
  window.LP360_SITES_CONFIG = SITES;
  window.LP360_USER_PAGES_CONFIG = USER_PAGES;
  window.LP360_GLOBAL_ICON_URL = GLOBAL_ICON_URL;
  window.LP360_CURRENT_SITE_KEY = SITE_KEY;
  window.APP_CONFIG = cfg;
  if (cfg.STUDENT_PROFILE_EXEC_URL) {
    window.STUDENT_PROFILE_WEB_APP_URL = cfg.STUDENT_PROFILE_EXEC_URL;
  }
  applyGlobalIcon_();
})();
