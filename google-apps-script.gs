/**
 * QTEDU Pinyin Practice — Google Apps Script
 * ============================================
 * Hướng dẫn:
 * 1. Mở https://script.google.com → New project
 * 2. Dán code này vào
 * 3. Đổi SPREADSHEET_ID thành ID của Google Sheet bạn
 * 4. Deploy → New deployment → Web app
 *    Execute as: Me | Who has access: Anyone
 * 5. Copy URL → dán vào script.js tại biến URL
 */

const SPREADSHEET_ID = 'YOUR_SPREADSHEET_ID_HERE';
const SHEET_NAME     = 'Phiên âm Bài 1';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    writeRow(data);
    return ContentService.createTextOutput(JSON.stringify({status:'ok'}))
      .setMimeType(ContentService.MimeType.JSON);
  } catch(err) {
    return ContentService.createTextOutput(JSON.stringify({status:'error',msg:err.message}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput(JSON.stringify({status:'ok',msg:'QTEDU Apps Script đang hoạt động.'}))
    .setMimeType(ContentService.MimeType.JSON);
}

function writeRow(d) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sh   = ss.getSheetByName(SHEET_NAME);
  if (!sh) { sh = ss.insertSheet(SHEET_NAME); writeHeader(sh); }
  if (sh.getLastRow() === 0) writeHeader(sh);

  const vnTime = Utilities.formatDate(new Date(d.submitted), 'Asia/Ho_Chi_Minh', 'dd/MM/yyyy HH:mm:ss');
  const m = Math.floor((d.timeSeconds||0)/60), s = (d.timeSeconds||0)%60;

  sh.appendRow([
    vnTime, d.name||'', d.class||'',
    d.totalPct||0, getRank(d.totalPct||0), `${m}p${s}s`,
    d.p1||0, d.p1d||'', d.p2||0, d.p2d||'',
    d.p3||0, d.p3d||'', d.p4||0, d.p4d||'',
    d.p5||0, d.p5d||'', d.p6||0, d.p6d||'',
    d.p7||0, d.p7d||'',
  ]);

  colorScore(sh, sh.getLastRow(), 4, d.totalPct||0);
}

function writeHeader(sh) {
  const h = [
    'Thời gian nộp','Họ tên','Lớp','Tổng (%)','Xếp loại','Thời gian làm',
    'P1 (%)','P1 chi tiết','P2 (%)','P2 chi tiết',
    'P3 (%)','P3 chi tiết','P4 (%)','P4 chi tiết',
    'P5 (%)','P5 chi tiết','P6 (%)','P6 chi tiết',
    'P7 (%)','P7 chi tiết',
  ];
  sh.appendRow(h);
  const r = sh.getRange(1,1,1,h.length);
  r.setBackground('#2563eb').setFontColor('#ffffff').setFontWeight('bold').setFontSize(11);
  sh.setFrozenRows(1);
  [160,150,70,90,110,100].forEach((w,i)=>sh.setColumnWidth(i+1,w));
}

function colorScore(sh, row, col, pct) {
  const cell = sh.getRange(row, col);
  const map = [[90,'#dcfce7','#166534'],[75,'#dbeafe','#1e40af'],[60,'#fef9c3','#854d0e'],[0,'#fee2e2','#991b1b']];
  for(const [thr,bg,fg] of map){if(pct>=thr){cell.setBackground(bg).setFontColor(fg).setFontWeight('bold');break;}}
}

function getRank(pct) {
  if(pct>=90) return '🏆 Xuất sắc';
  if(pct>=80) return '⭐ Giỏi';
  if(pct>=70) return '👍 Khá';
  if(pct>=60) return '✅ Đạt';
  return '📚 Cần cố gắng';
}

function taoTongHop() {
  const ss=SpreadsheetApp.openById(SPREADSHEET_ID);
  const ds=ss.getSheetByName(SHEET_NAME);
  if(!ds){Logger.log('Chưa có dữ liệu');return;}
  const rows=ds.getDataRange().getValues().slice(1);
  const byClass={};
  rows.forEach(r=>{
    const cls=r[2]||'?', pct=Number(r[3])||0;
    if(!byClass[cls]) byClass[cls]={names:[],scores:[]};
    byClass[cls].names.push(r[1]); byClass[cls].scores.push(pct);
  });
  let sh=ss.getSheetByName('Tổng hợp');
  if(sh) ss.deleteSheet(sh);
  sh=ss.insertSheet('Tổng hợp');
  sh.appendRow(['Lớp','Số học viên','Điểm TB (%)','Cao nhất','Thấp nhất']);
  sh.getRange(1,1,1,5).setBackground('#2563eb').setFontColor('#fff').setFontWeight('bold');
  Object.entries(byClass).forEach(([cls,{scores,names}])=>{
    const avg=Math.round(scores.reduce((a,b)=>a+b,0)/scores.length);
    sh.appendRow([cls,names.length,avg,Math.max(...scores),Math.min(...scores)]);
  });
  sh.autoResizeColumns(1,5);
  Logger.log('Xong!');
}
