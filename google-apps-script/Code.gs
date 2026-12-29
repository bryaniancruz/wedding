var SPREADSHEET_ID = '1a8fKzhXAOa3bVDYsC1v8vt5NFecuZT3lKuXp3iI-D6M';

function doPost(event) {
  var parameters = event && event.parameter ? event.parameter : {};
  var name = String(parameters.name || '').trim();
  var contactNumber = String(parameters.contactNumber || '').trim();
  var attendance = String(parameters.attendance || '').trim();

  if (!name || (attendance !== 'yes' && attendance !== 'no')) {
    throw new Error('A guest name and valid attendance response are required.');
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    var spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    var sheet = spreadsheet.getSheetByName('RSVP') || spreadsheet.insertSheet('RSVP');
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Submitted At', 'Guest Name', 'Attendance', 'Contact Number']);
    } else {
      var headers = sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), 1)).getValues()[0];
      if (headers.indexOf('Contact Number') === -1) {
        sheet.getRange(1, 4).setValue('Contact Number');
      }
    }
    sheet.appendRow([
      new Date(),
      name,
      attendance === 'yes' ? 'Attending' : 'Declined',
      contactNumber,
    ]);
  } finally {
    lock.releaseLock();
  }

  return ContentService.createTextOutput('RSVP saved.');
}
