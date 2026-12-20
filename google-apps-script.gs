/** Farida Farmacy: save orders in Sheets and prescription files in private Drive. */
function doPost(e) {
  try {
    var data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var props = PropertiesService.getScriptProperties();
    var secret = props.getProperty('API_SECRET');
    if (!secret || !data.secret || data.secret !== secret) return output({ok:false, message:'Unauthorized'});

    var spreadsheetId = props.getProperty('SPREADSHEET_ID');
    var folderId = props.getProperty('DRIVE_FOLDER_ID');
    if (!spreadsheetId || !folderId) return output({ok:false, message:'Google storage is not configured'});
    var ss = SpreadsheetApp.openById(spreadsheetId);
    var now = new Date();

    if (data.type === 'order') {
      var sheet = getSheet(ss, 'الطلبات', ['التاريخ','رقم الطلب','اسم العميل','رقم الموبايل','العنوان','المنتجات','الإجمالي (ج.م)','حالة الطلب']);
      var reference = 'FF-' + Utilities.formatDate(now, Session.getScriptTimeZone(), 'yyyyMMdd-HHmmss');
      var items = (data.items || []).map(function(x){ return x.name + ' × ' + x.qty + ' (' + Number(x.price).toFixed(2) + ' ج.م)'; }).join(' | ');
      sheet.appendRow([now, reference, safe(data.customerName), safe(data.phone), safe(data.address), safe(items), Number(data.total) || 0, 'جديد']);
      return output({ok:true, reference:reference});
    }

    if (data.type === 'prescription') {
      if (!data.file || !data.file.base64 || !data.file.mimeType) return output({ok:false, message:'Missing prescription file'});
      var bytes = Utilities.base64Decode(data.file.base64);
      if (bytes.length > 10 * 1024 * 1024) return output({ok:false, message:'File too large'});
      var safeName = String(data.file.name || 'prescription').replace(/[^\w.\-\u0600-\u06FF]/g, '_').slice(0,100);
      var blob = Utilities.newBlob(bytes, data.file.mimeType, safeName);
      var folder = DriveApp.getFolderById(folderId);
      var file = folder.createFile(blob); // Private by default; do not enable link sharing.
      var sheet = getSheet(ss, 'الروشتات', ['التاريخ','رقم المرجع','اسم العميل','رقم الموبايل','العنوان','اسم الملف','رابط الملف','حالة المراجعة']);
      var reference = 'RX-' + Utilities.formatDate(now, Session.getScriptTimeZone(), 'yyyyMMdd-HHmmss');
      sheet.appendRow([now, reference, safe(data.customerName), safe(data.phone), safe(data.address), safe(safeName), file.getUrl(), 'جديدة']);
      return output({ok:true, reference:reference});
    }
    return output({ok:false, message:'Unknown request type'});
  } catch (err) {
    console.error(err);
    return output({ok:false, message:'Unable to save record'});
  }
}

function getSheet(ss, name, headers) {
  var sheet = ss.getSheetByName(name) || ss.insertSheet(name);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  }
  return sheet;
}
function safe(value) {
  var s = String(value == null ? '' : value).slice(0, 5000);
  return /^[=+@]/.test(s) ? "'" + s : s;
}
function output(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
