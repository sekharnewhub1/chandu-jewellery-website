// Set SPREADSHEET_ID in Project Settings > Script properties before deployment.
function doPost(e) {
  var fields = e && e.parameter ? e.parameter : {};
  var name = String(fields.name || '').trim().slice(0, 100);
  var phone = String(fields.phone || '').trim().slice(0, 30);
  var product = String(fields.product || '').trim().slice(0, 200);
  var requirement = String(fields.requirement || '').trim().slice(0, 2000);
  if (!name || !phone || !product) return response({ok:false, error:'Missing fields'});
  var id = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
  if (!id) return response({ok:false, error:'Spreadsheet not configured'});
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    var book = SpreadsheetApp.openById(id);
    var sheet = book.getSheetByName('Enquiries') || book.insertSheet('Enquiries');
    if (sheet.getLastRow() === 0) sheet.appendRow(['Received', 'Name', 'Phone', 'Product', 'Requirement', 'Source', 'Follow-up status', 'Order status']);
    sheet.appendRow([new Date(), safeCell(name), safeCell(phone), safeCell(product), safeCell(requirement),
      safeCell(String(fields.source || 'Website').slice(0, 100)),
      safeCell(String(fields.followUp || 'New').slice(0, 50)),
      safeCell(String(fields.orderStatus || 'Not ordered').slice(0, 50))]);
    return response({ok:true});
  } catch (error) {
    console.error(error);
    return response({ok:false, error:'Could not save enquiry'});
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}

function safeCell(value) {
  return /^[=+\-@\t\r]/.test(value) ? "'" + value : value;
}

function response(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
}
