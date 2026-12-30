// Google Apps Script backend for BOTH invitation sites (Wedding + Homecoming).
// Paste into the Apps Script editor bound to your Google Sheet
// (Extensions > Apps Script), then deploy as a Web App. See README.md.
//
// Tabs this script creates in the same spreadsheet:
//   "Wedding RSVPs"      - responses from the Wedding site
//   "Homecoming RSVPs"   - responses from the Homecoming site
//   "Summary"            - cumulative totals for both, rebuilt after every RSVP

const EVENTS = {
  wedding: { tab: 'Wedding RSVPs', label: 'Wedding (29 Jan 2027)' },
  homecoming: { tab: 'Homecoming RSVPs', label: 'Homecoming (3 Feb 2027)' },
};
const SUMMARY_SHEET_NAME = 'Summary';
const HEADER = ['Timestamp', 'Status', 'Name', 'Guests', 'Greeting'];

// Optional safeguard: set a private string here and the same value as
// RSVP_SECRET in src/data/config.js. Leave both blank to skip.
const SHARED_SECRET = '';

function json_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function getEventSheet_(eventId) {
  const ev = EVENTS[eventId];
  if (!ev) return null;
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(ev.tab);
  if (!sheet) {
    sheet = ss.insertSheet(ev.tab);
    sheet.appendRow(HEADER);
  }
  return sheet;
}

// Rebuilds the Summary tab from every row of both RSVP tabs.
function updateSummary_() {
  const ids = Object.keys(EVENTS);
  const stats = {};

  ids.forEach((id) => {
    const rows = getEventSheet_(id).getDataRange().getValues().slice(1);
    const s = { responses: 0, yes: 0, no: 0, guests: 0, messages: 0 };
    rows.forEach(([, status, , guests, greeting]) => {
      if (!status) return; // skip blank rows
      s.responses += 1;
      if (status === 'yes') {
        s.yes += 1;
        s.guests += Number(guests) || 0;
      } else if (status === 'no') {
        s.no += 1;
      }
      if (greeting && String(greeting).trim()) s.messages += 1;
    });
    stats[id] = s;
  });

  const metrics = [
    ['Total responses', 'responses'],
    ['Attending (Yes)', 'yes'],
    ['Not attending (No)', 'no'],
    ['Total guests (from Yes responses)', 'guests'],
    ['Messages left', 'messages'],
  ];

  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let summary = ss.getSheetByName(SUMMARY_SHEET_NAME);
  if (!summary) summary = ss.insertSheet(SUMMARY_SHEET_NAME);
  summary.clear();

  summary.appendRow(['Metric'].concat(ids.map((id) => EVENTS[id].label), ['Both events']));
  metrics.forEach(([label, key]) => {
    const values = ids.map((id) => stats[id][key]);
    const total = values.reduce((a, b) => a + b, 0);
    summary.appendRow([label].concat(values, [total]));
  });
  summary.appendRow(['Last updated', new Date().toISOString()]);
  summary.getRange(1, 1, 1, ids.length + 2).setFontWeight('bold');
  summary.autoResizeColumns(1, ids.length + 2);
}

// RSVP form submission (POST). The body must include "event":
// "wedding" or "homecoming", which decides the tab the row goes to.
function doPost(e) {
  // Running doPost straight from the editor has no request: fail gracefully.
  if (!e || !e.postData) {
    return json_({ ok: false, error: 'No request data. Use testDoPost() to test from the editor.' });
  }

  const data = JSON.parse(e.postData.contents);

  if (SHARED_SECRET && data.secret !== SHARED_SECRET) {
    return json_({ ok: false, error: 'unauthorized' });
  }

  const sheet = getEventSheet_(data.event);
  if (!sheet) {
    return json_({ ok: false, error: 'unknown event: ' + data.event });
  }

  sheet.appendRow([
    data.timestamp || new Date().toISOString(),
    data.status || '',
    data.name || '',
    data.guests || 0,
    data.greeting || '',
  ]);

  updateSummary_();
  return json_({ ok: true });
}

// Greetings for the "Messages for us" card (GET ?event=wedding|homecoming).
// Only the name and message are returned (never status, guest counts or times),
// and only for rows that actually left a message.
function doGet(e) {
  const eventId = e && e.parameter ? e.parameter.event : '';
  const sheet = getEventSheet_(eventId);
  if (!sheet) return json_([]);

  const rows = sheet.getDataRange().getValues().slice(1);
  const result = rows
    .filter((row) => row[4] && String(row[4]).trim())
    .map((row) => ({ name: row[2], greeting: row[4] }));
  return json_(result);
}

// ---- Helpers to run from the editor ---------------------------------------

// Run once after pasting the code: creates both RSVP tabs and the Summary tab.
function setupSheets() {
  updateSummary_();
}

function manuallyRefreshSummary() {
  updateSummary_();
}

// Simulates a real submission. Change the event to test the other tab.
function testDoPost() {
  const result = doPost({
    postData: {
      contents: JSON.stringify({
        event: 'wedding', // or 'homecoming'
        status: 'yes',
        name: 'Test Guest',
        guests: 2,
        greeting: 'This is a test row. Safe to delete from the sheet.',
        timestamp: new Date().toISOString(),
        secret: SHARED_SECRET,
      }),
    },
  });
  Logger.log(result.getContent());
}
