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
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbzYwDSUSgfNKc9-YwnlVBNLIuYL_vxXzblrRJRr6LzkvcUvkquz7CejpDEPmW90XF9r/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลโคกลำพาน',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลโคกลำพาน'
    }),
    '2': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycby675PysQxq4fcfknRfYUpM0VHQ7DzFQGnMSz3bOSQGQbMqX5cVtxueRU1L-To40neANw/exec',
      SEO_TITLE: 'ศกร.ระดับคำบลเขาสามยอด2',
      SEO_DESCRIPTION: 'ศกร.ระดับคำบลเขาสามยอด2'
    }),
    '3': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbxofei9_9G269-TIpdNMElm4cFY7y6Aro3J59qQHQKOS0xAjeCEaGy2M7_xteTmZWMK/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลกกโก',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลกกโก'
    }),
    '4': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbzPREEaQa01nZfndvRGDNNgzLefUrsK_r9bvXDBAuNn9BsCgWQIhZuNe-Py8KIPd6ZKGw/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลสี่คลอง',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลสี่คลอง'
    }),
    '5': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbxDJaZSYAuDlLXjN2xorJDgXYc6u44bv5nZcBeuScpMxH22lsuC_Pj84RNHzI-VZmOzLw/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลโก่งธนู',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลโก่งธนู'
    }),
    '6': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbxdXIrI7V2YkeGbXWtXnIhyglLwVhDdEvIiPKSKbn_ETGSZ4987StXQ73apSLkmfoWv/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลเขาพระงาม',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลเขาพระงาม'
    }),
    '7': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbwALLr7BlZcnpW4Zc5q8XqjNN7hq8qQL0Z4DXiqeksEm4zvn_WJlqZhr0vo5rhkdNo/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลเขาสามยอด',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลเขาสามยอด'
    }),
    '8': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbxjAlxJXRdsmP57PI-Gum7be-779fU5akzmw3HTpLoMtquec7VVKJvcR2IKVd0D8e1V/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลโคกกะเทียม',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลโคกกะเทียม'
    }),
    '9': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbws_dV9G-o1jwTr3rr5EklQRI89J0oY79rynOmNbgTlW0AfLAXHxNgTta-IsCuYiYCbMg/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลโพธิ์เก้าต้น',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลโพธิ์เก้าต้น'
    }),
    '10': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbyeo2vDylYDLC3stsE-BC2O88vTO5tvxGD0Otn6PJlqsLWQyJfbvn6FwHxKEMQyblfs6g/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลโคกตูม',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลโคกตูม'
    }),
    '11': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbxlkGfOPi0ivOv0ZUE52ZNucqq_3vPXwZPv7_dXmMGkfxleRN_bAAyItbtAlJ9cC1Ie/exec',
      SEO_TITLE: 'ศกร.ท่าศาลา',
      SEO_DESCRIPTION: 'ศกร.ท่าศาลา'
    }),
    '12': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbzOfaIxh78IL4Ay5nw-7gLJOFHu5m9sfoU8HCTEBOt1gZlt-X-nC4cEVp0sMPUwPd0w/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลดอนโพธิ์',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลดอนโพธิ์'
    }),
    '13': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbx3eCIENN3oSEXip7VJBJnnjwTGiOK1nAsp4M3CMjt3UD2Q-L8HMtRqWz1lc6QHCVl_/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลท่าแค',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลท่าแค'
    }),
    '14': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbyFW4f5_FFWHwbFfkHnhBGcAxxbQbE6C2OTYNw6BBpNwq4kF315hIkKTe66iVRqenwMeA/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลบางขันหมาก',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลบางขันหมาก'
    }),
    '15': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbzaUwyMhm1KhBj2UORrxCeITnXPropDavuQIWEuo0FmWaCqS0AddwOnu3oWOQta2nQ9fA/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลป่าตาล',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลป่าตาล'
    }),
    '16': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbzsSJapvnNjBocJBWgd20Xtt9mv9O_5Ardzt1EkhGFfEM5fpoujHfuel-417vORl0Um/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลท่าหิน',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลท่าหิน'
    }),
    '17': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbzMltqb5YonVyhdAu9RMLnbrSMWzcGOKEjfPSBGZZYhxINsJrwnrt-NpklmDwxUt0c/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลถนนใหญ่',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลถนนใหญ่'
    }),
    '18': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbxSk4EncmUY_PtsM4RPJkgBO6m8_EIEJV5dXgy__JiDn6WSYfTtP9IkxxV5WXsCJyvV/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลนิคมสร้างตนเอง',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลนิคมสร้างตนเอง'
    }),
    '19': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbyBh7INt9Y5MssFbKg-LhD9B-ancpK7hvuFt5OTxnkpGUGFq8BrXDnPa40kp45qVjIQ/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลบ้านข่อย',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลบ้านข่อย'
    }),
    '20': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbylklfh2FElBSgM86MgK9ay0v0FVsAoONENp6hXWFT3Ef9CUjDGwYbOzoutkHzFlnYZ/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลตะลุง',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลตะลุง'
    }),
    '21': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycby015yUiO7yNciYXnp50Sy8RAM8woQ_TrY6k9-LS7nV4B9fVgT49BUskUCBMPUV-kXG/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลพรหมมาสตร์',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลพรหมมาสตร์'
    }),
    '22': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbwkVJqNifukicBdYSe93okq9yGsyZQRjmANlCl06IfgulF7E7uanFw7AEz4FiGbqmmk/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลทะเลชุบศร',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลทะเลชุบศร'
    }),
    '23': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbyXoLdH5owcpxxeUYZAU45trrgwR9NOJfxPUpzV9cisuP37TF64i47b9YwM-e4MH7EJCA/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลท้ายตลาด',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลท้ายตลาด'
    }),
    '24': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbymQ6HryydvUdOIySgVwhKj6AJN2xtA6ja8QUESxl0ffsvfsGLUQUDFLIiGDUh6YATJ/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลงิ้วราย',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลงิ้วราย'
    }),
        '25': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbwmq9vVd86MfaRn8vv6okHmeYgqItYL0w_008R1h3doxEvV7LGeuE8vriPEvKYwE24v/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลโพธิ์ตรุ',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลโพธิ์ตรุ'
    }),
        '26': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbyD694gj27luK3aAgdMsp-1Vjvh1dorClwgrIhviYe_pziEl8jSorCNf1YcLQqCiQHGrQ/exec',
      SEO_TITLE: 'ศกร.ระดับตำบลทะเลชุบศร(เทศบาลเมืองลพบุรี)',
      SEO_DESCRIPTION: 'ศกร.ระดับตำบลทะเลชุบศร(เทศบาลเมืองลพบุรี)'
    }),
    '27': Object.freeze({
      EXEC_URL: 'https://script.google.com/macros/s/AKfycbyxomwCcIyJ7Qn77yH6Fd7dwk9WTrqqKtf95Wjep7n-1H4g800RFy7uv7D05KeSznoy/exec',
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
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbwrQKFbpUQjMuqen6J7ABlgDNySb7iDvNnLEC3wru1RgQTkRDMBWa4joBe034Nnam2DNQ/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbwkVJqNifukicBdYSe93okq9yGsyZQRjmANlCl06IfgulF7E7uanFw7AEz4FiGbqmmk/exec",
      CACHE_PREFIX: "LP360:TAMBOL:THALECHUPSORN:"
    }),
    "khoktum": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลโคกตูม",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbymsnYsnT8N75BUOD4BsQQV6NV7dLUSUY9CZZaLhi8WIPGlNg8Qy0fK6U7x_t4PSZpWSQ/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbyeo2vDylYDLC3stsE-BC2O88vTO5tvxGD0Otn6PJlqsLWQyJfbvn6FwHxKEMQyblfs6g/exec",
      CACHE_PREFIX: "LP360:TAMBOL:KHOKTUM:"
    }),
    "khaosamyot": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลเขาสามยอด",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbxiCGDNUzaZLE6io8ZUwuuTS7ElmQw4Jrn1Mryz_EvfV6aOm0tnNAyitwYEeOXGcWOBQw/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbwALLr7BlZcnpW4Zc5q8XqjNN7hq8qQL0Z4DXiqeksEm4zvn_WJlqZhr0vo5rhkdNo/exec",
      CACHE_PREFIX: "LP360:TAMBOL:KHAOSAMYOT:"
    }),
    "bankhoi": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลบ้านข่อย",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbyZdjZI4YLiMg9nJmMMTQvjlTQeVpxGmx_gwhWlKB11s0WwsYOWAvpOv7d0zW3JCjg-/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbyBh7INt9Y5MssFbKg-LhD9B-ancpK7hvuFt5OTxnkpGUGFq8BrXDnPa40kp45qVjIQ/exec",
      CACHE_PREFIX: "LP360:TAMBOL:BANKHOI:"
    }),
    "thasala": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลท่าศาลา",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbzZRh5BcbLZShEYOdv59UaIaJ1FbVHrJe5N4YgGnN-ds4jBJEG6kzQFVRv72YbsJfvM/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbxlkGfOPi0ivOv0ZUE52ZNucqq_3vPXwZPv7_dXmMGkfxleRN_bAAyItbtAlJ9cC1Ie/exec",
      CACHE_PREFIX: "LP360:TAMBOL:THASALA:"
    }),
    "thanonyai": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลถนนใหญ่",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbyKsf2rvEHdsZDzwqiA8m-WIerLL9mLyflVrKmCVibdAMFtXr1Fn-L4ap0UzZLMlbSK/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbzMltqb5YonVyhdAu9RMLnbrSMWzcGOKEjfPSBGZZYhxINsJrwnrt-NpklmDwxUt0c/exec",
      CACHE_PREFIX: "LP360:TAMBOL:THANONYAI:"
    }),
    "ngiorai": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลงิ้วราย",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbzgqPCH1vnpOCnwv_CC--skU1L8MQvsk0jX8iUw-o2hqaLyw23a6tvukJnVrp_rNUzd/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbymQ6HryydvUdOIySgVwhKj6AJN2xtA6ja8QUESxl0ffsvfsGLUQUDFLIiGDUh6YATJ/exec",
      CACHE_PREFIX: "LP360:TAMBOL:NGIORAI:"
    }),
    "khoklamphan": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลโคกลำพาน",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbzMztg5tywZKbfQk3UDvaSDkDoZleOIDoavQw-eVYMQQNPJWK3unew8eDp1ejWryZfwOQ/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbzYwDSUSgfNKc9-YwnlVBNLIuYL_vxXzblrRJRr6LzkvcUvkquz7CejpDEPmW90XF9r/exec",
      CACHE_PREFIX: "LP360:TAMBOL:KHOKLAMPHAN:"
    }),
    "kokko": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลกกโก",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbyng-4htBjbzX5QgLVH-oufk18lTMD2XOe7SjWOt4cs4NYwhpkCtAETwWZQ7cRU34Oc/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbxofei9_9G269-TIpdNMElm4cFY7y6Aro3J59qQHQKOS0xAjeCEaGy2M7_xteTmZWMK/exec",
      CACHE_PREFIX: "LP360:TAMBOL:KOKKO:"
    }),
    "talung": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลตะลุง",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbxnxEVcsSk-5gXYW4uZymdrZVeBMkl6TOAmdTdChhbCBAvpRZwmWfN3p2BtsWv-XwIUtw/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbylklfh2FElBSgM86MgK9ay0v0FVsAoONENp6hXWFT3Ef9CUjDGwYbOzoutkHzFlnYZ/exec",
      CACHE_PREFIX: "LP360:TAMBOL:TALUNG:"
    }),
    "patan": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลป่าตาล",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbygkm1tl0vLB4o5CKCLCRB_mY8lDCb5jmwnKX2X5CQfrs3ahwUDbgld4v0xmsd7IDOT/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbzaUwyMhm1KhBj2UORrxCeITnXPropDavuQIWEuo0FmWaCqS0AddwOnu3oWOQta2nQ9fA/exec",
      CACHE_PREFIX: "LP360:TAMBOL:PATAN:"
    }),
    "khaosamyot2": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลเขาสามยอด 2",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbx3jpC0ivEGxpE03UbQJhsAN98LXmy0nSp7L4A05ywtlIYD1qzo0UvHnNq-a7IRSuCA/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycby675PysQxq4fcfknRfYUpM0VHQ7DzFQGnMSz3bOSQGQbMqX5cVtxueRU1L-To40neANw/exec",
      CACHE_PREFIX: "LP360:TAMBOL:KHAOSAMYOT2:"
    }),
    "thakhae": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลท่าแค",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbw-U0e3v4TTvNCsn-8CUzwYpuS93ofR2iqupbWf8lAICq6f7pc8k3YwqfKvn8OL7TkzVQ/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbx3eCIENN3oSEXip7VJBJnnjwTGiOK1nAsp4M3CMjt3UD2Q-L8HMtRqWz1lc6QHCVl_/exec",
      CACHE_PREFIX: "LP360:TAMBOL:THAKHAE:"
    }),
    "photru": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลโพธิ์ตรุ",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbynq7JeDFipdTJsRySvkNi3ZogkAC6XMMzt2jiTW4WTrYXNzDbTuYYVw8L0M-seucu6Fg/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbwmq9vVd86MfaRn8vv6okHmeYgqItYL0w_008R1h3doxEvV7LGeuE8vriPEvKYwE24v/exec",
      CACHE_PREFIX: "LP360:TAMBOL:PHOTRU:"
    }),
    "bangkhanmak": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลบางขันหมาก",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbyp0njkZjShRPFheqL8y8yRslllgoYXvCVBdWddgxfNe__VM5vKqL0Hg0KQYCQIAwJ6/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbyFW4f5_FFWHwbFfkHnhBGcAxxbQbE6C2OTYNw6BBpNwq4kF315hIkKTe66iVRqenwMeA/exec",
      CACHE_PREFIX: "LP360:TAMBOL:BANGKHANMAK:"
    }),
    "phokaoton": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลโพธิ์เก้าต้น",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbzwZo9k7QCYJUEFjHPCXT9xEKRWDGSUbqbEz7rrIA6Rkjq_yBbcD8IytIC6nnp99yQ1/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbws_dV9G-o1jwTr3rr5EklQRI89J0oY79rynOmNbgTlW0AfLAXHxNgTta-IsCuYiYCbMg/exec",
      CACHE_PREFIX: "LP360:TAMBOL:PHOKAOTON:"
    }),
    "thahin": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลท่าหิน",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbwdKEAKmdQEFykygbprNkbmfGwcvDNaQlPdUpOJ29SwDizIWV5FM3Fle_Odj3QSnMCW/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbzsSJapvnNjBocJBWgd20Xtt9mv9O_5Ardzt1EkhGFfEM5fpoujHfuel-417vORl0Um/exec",
      CACHE_PREFIX: "LP360:TAMBOL:THAHIN:"
    }),
    "nikomsangtoneng": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลนิคมสร้างตนเอง",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbxk7ZUuLrQbM8QtYzmaZSugy0WQijKoSAGPANQA6eQ9MFqIOT_aY6Fb9esDlQ_NVSWIIA/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbxSk4EncmUY_PtsM4RPJkgBO6m8_EIEJV5dXgy__JiDn6WSYfTtP9IkxxV5WXsCJyvV/exec",
      CACHE_PREFIX: "LP360:TAMBOL:NIKOMSANGTONENG:"
    }),
    "khokkrathiam": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลโคกกะเทียม",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbykAoIctRgDEXPM0K-NyXPQZHYF2QR92DyXwkF6uHA1gM8rU7-jVDs8dHE3ULIm_H5gCw/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbxjAlxJXRdsmP57PI-Gum7be-779fU5akzmw3HTpLoMtquec7VVKJvcR2IKVd0D8e1V/exec",
      CACHE_PREFIX: "LP360:TAMBOL:KHOKKRATHIAM:"
    }),
    "khaophrangam": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลเขาพระงาม",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbwQ3jswnsHgzrkPgnlU4JEUZGlh7THjy73S9rgqKYglSGooZTVF36SIodtoHxZHlQvKbg/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbxdXIrI7V2YkeGbXWtXnIhyglLwVhDdEvIiPKSKbn_ETGSZ4987StXQ73apSLkmfoWv/exec",
      CACHE_PREFIX: "LP360:TAMBOL:KHAOPHRANGAM:"
    }),
    "phrommat": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลพรหมมาสตร์",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbw0eprlSJutGhilwJftD83aIhWIxBo959BFPeddUtn6av2BoIrTGgLVFD404SpTZ81d/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycby015yUiO7yNciYXnp50Sy8RAM8woQ_TrY6k9-LS7nV4B9fVgT49BUskUCBMPUV-kXG/exec",
      CACHE_PREFIX: "LP360:TAMBOL:PHROMMAT:"
    }),
    "thaitalat": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลท้ายตลาด",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbys7i8dESG4ZVyfgFXbksUaihjbDmMpmOR_XCRzBBqN8sPPHDaDaW4MzI5XpThZ5Qco/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbyXoLdH5owcpxxeUYZAU45trrgwR9NOJfxPUpzV9cisuP37TF64i47b9YwM-e4MH7EJCA/exec",
      CACHE_PREFIX: "LP360:TAMBOL:THAITALAT:"
    }),
    "sikhlong": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลสี่คลอง",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbynGK1_roNLOYRmDlTk-9FvD5a21gG27Wya2pZ1G2sEi-0iU0ajkgVuVNIqXXw4S2sx/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbzPREEaQa01nZfndvRGDNNgzLefUrsK_r9bvXDBAuNn9BsCgWQIhZuNe-Py8KIPd6ZKGw/exec",
      CACHE_PREFIX: "LP360:TAMBOL:SIKHLONG:"
    }),
    "thalechupsorn-mueanglopburi": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลทะเลชุบศร(เทศบาลเมืองลพบุรี)",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbz1a2_GKhK5f-Bq_V4fKIRVbxJAtNhS8alWIu_ausHd63UJy1NQjAwbQxNYubm7jnNc/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbyD694gj27luK3aAgdMsp-1Vjvh1dorClwgrIhviYe_pziEl8jSorCNf1YcLQqCiQHGrQ/exec",
      CACHE_PREFIX: "LP360:TAMBOL:THALECHUPSORN-MUEANGLOPBURI:"
    }),
    "special-ed": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ครูผู้สอนคนพิการ",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbyt5XXY0ruhVgLhcIoSusDdlxsohjGcyRz8HaMAvo-fhPiZlr4M2GCgOzwqH_Dgtk7p/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbyxomwCcIyJ7Qn77yH6Fd7dwk9WTrqqKtf95Wjep7n-1H4g800RFy7uv7D05KeSznoy/exec",
      CACHE_PREFIX: "LP360:TAMBOL:SPECIAL-ED:"
    }),
    "donpho": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลดอนโพธิ์",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbwceC8rppb4ZS1TzDO3zzdJMou_UUxLr46Bfy-qaNUpqeJrpxYbZUiEKD6_3dVYhDsW/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbzOfaIxh78IL4Ay5nw-7gLJOFHu5m9sfoU8HCTEBOt1gZlt-X-nC4cEVp0sMPUwPd0w/exec",
      CACHE_PREFIX: "LP360:TAMBOL:DONPHO:"
    }),
    "kongthanu": Object.freeze({
      SITE_TYPE: 'TAMBOL',
      SEO_TITLE: "ศกร.ระดับตำบลโก่งธนู",
      SEO_DESCRIPTION: "เว็บไซต์ศูนย์การเรียนรู้ระดับตำบล เรียนรู้ทุกที่ ทุกเวลา ทุกช่วงวัย",
      MAIN_EXEC_URL: "https://script.google.com/macros/s/AKfycbyoKp56gzSiaSAn_fS8YwW8zMWKtuVCGqj29bGNi4QJwfA7ZoPHSoCluR6Dz1AmLkO5/exec",
      STUDENT_PROFILE_EXEC_URL: "https://script.google.com/macros/s/AKfycbxDJaZSYAuDlLXjN2xorJDgXYc6u44bv5nZcBeuScpMxH22lsuC_Pj84RNHzI-VZmOzLw/exec",
      CACHE_PREFIX: "LP360:TAMBOL:KONGTHANU:"
    }),
    librarylopburi1: Object.freeze({
      SITE_TYPE: 'LIBRARY',
      SEO_TITLE: 'ห้องสมุดประชาชนจังหวัดลพบุรี',
      SEO_DESCRIPTION: 'ห้องสมุดประชาชนจังหวัดลพบุรี',
      MAIN_EXEC_URL: 'https://script.google.com/macros/s/AKfycbyophYK2laHs8LYhT6JhW-OXZ2FRML-NIEEYDRTtJUuLQHk41wp2eZydBMroaajye13Vw/exec',
      CACHE_PREFIX: 'LP360:LIBRARY:LOPBURI1:'
    }),
    librarylopburi2: Object.freeze({
      SITE_TYPE: 'LIBRARY',
      SEO_TITLE: 'ห้องสมุดประชาชน เฉลิมราชกุมารี อําเภอเมืองลพบุรี',
      SEO_DESCRIPTION: 'ห้องสมุดประชาชน เฉลิมราชกุมารี อําเภอเมืองลพบุรี',
      MAIN_EXEC_URL: 'https://script.google.com/macros/s/AKfycbybpUwppgZ6Sdy3uT9QD7EW_CgiW_uy_27j7A1Hd7evpYSGgRXQVGLE7IIbK3JWIUYkhQ/exec',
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
