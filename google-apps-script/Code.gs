/**
 * Google Apps Script — paste into your Google Sheet:
 * Extensions > Apps Script > Code.gs, then Deploy > New deployment > Web app
 *   - Execute as: Me
 *   - Who has access: Anyone
 * Copy the /exec URL into .env.local as GOOGLE_SHEETS_WEB_APP_URL.
 *
 * Columns written to the first tab:
 * Timestamp | Name | Email | Scope | Message | Source | User-Agent
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    var data = {};

    if (e && e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (err) {
        data = e.parameter || {};
      }
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    var name = String(data.name || "").trim();
    var email = String(data.email || "").trim();
    if (!name || !email) {
      return jsonResponse({ ok: false, error: "Name and email are required." });
    }

    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      name,
      email,
      String(data.scope || ""),
      String(data.message || ""),
      String(data.source || "website"),
      String(data.userAgent || ""),
    ]);

    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function doGet() {
  return jsonResponse({ ok: true, status: "Flying Promotion brief endpoint is live." });
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON);
}
