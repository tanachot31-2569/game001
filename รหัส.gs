/**
 * Google Apps Script สำหรับเชื่อมต่อเกมกับ Google Sheet
 * ผู้เขียน: นายธนโชติ วงค์คำ
 */

function doGet() {
  return HtmlService.createTemplateFromFile('index')
    .evaluate()
    .setTitle('เกมการงานอาชีพ ป.3 (อจท.)')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

// ฟังก์ชันบันทึกข้อมูลลง Sheet
function saveData(userData) {
  const ssId = '17bAWw1FX_iA1PCZEvqQR_gqVcI-3hNBVfu1KkaiSP0M'; // ลิงก์ที่คุณให้มา
  const sheet = SpreadsheetApp.openById(ssId).getSheets()[0];
  
  // ตรวจสอบว่ามีหัวตารางหรือยัง
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(['วัน-เวลา', 'ชื่อ-นามสกุล', 'คะแนน', 'ระดับชั้น']);
  }
  
  sheet.appendRow([
    new Date(),
    userData.name,
    userData.score,
    userData.grade
  ]);
  
  return "บันทึกสำเร็จ!";
}
