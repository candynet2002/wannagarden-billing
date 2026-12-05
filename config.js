// ==========================================
// ไฟล์ตั้งค่ากลาง (config.js) ใช้ร่วมกันทุกหน้า
// ==========================================
const API_URL = 'https://script.google.com/macros/s/AKfycbwERoVB-1kJ7wFx0p5RFchF_Eo9wPXy6q5mpQKmrBiMuG7g9sgd6H2i-373rpBrLfcv/exec';

// ฟังก์ชันส่งคำสั่งไปที่ Google Apps Script
async function callApi(payload) {
  if (API_URL.includes('วาง_URL')) {
    alert('กรุณานำลิงก์ Web App URL จาก Google Apps Script มาใส่ในไฟล์ config.js ก่อนครับ');
    return { success: false };
  }
  const res = await fetch(API_URL, {
    method: 'POST',
    body: JSON.stringify(payload)
  });
  return await res.json();
}

// ตรวจสอบสิทธิ์การเข้าใช้งานในหน้าย่อย (ถ้ายังไม่ล็อกอิน ให้เด้งกลับหน้า index.html)
function requireLogin() {
  const staffJson = localStorage.getItem('wg_pos_staff');
  if (!staffJson) {
    window.location.href = 'index.html';
    return null;
  }
  return JSON.parse(staffJson);
}

// ออกจากระบบ
function logoutSystem() {
  localStorage.removeItem('wg_pos_staff');
  window.location.href = 'index.html';
}

// ดึงค่าตั้งค่าหัวบิล/โลโก้ที่แคชไว้ในเครื่อง
function getCachedConfig() {
  try {
    return JSON.parse(localStorage.getItem('wg_pos_config') || '{}');
  } catch (e) {
    return {};
  }
}
