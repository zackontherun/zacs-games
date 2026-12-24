/**
 * Zac's Games: keeps the reviews in a Google Sheet called "Zac's Games reviews".
 * The sheet is made in your Drive the first time this runs.
 *
 * To hide a review from the site, type anything in its Hide column.
 * To remove one for good, delete its row.
 */
var HEAD = ['When', 'Game', 'Name', 'Stars', 'Comment', 'Hide', 'Device (private)'];

function doGet() { return json_({ ok: true, reviews: list_() }); }

function doPost(e) {
  var lock = LockService.getScriptLock();
  try { lock.waitLock(15000); } catch (err) { return json_({ error: 'busy' }); }
  try {
    var ask = JSON.parse(e.postData.contents), stars = Number(ask.stars);
    var game = String(ask.game || ''), device = String(ask.device || '');
    var name = clean_(ask.name, 24), comment = clean_(ask.comment, 280);
    if (ask.website) return json_({ ok: true, reviews: list_() });          // a hidden box only spam bots fill in
    if (!/^[a-z0-9-]{1,40}$/.test(game) || !/^[a-z0-9-]{16,40}$/.test(device)) return json_({ error: 'bad' });
    if (!name || [1, 2, 3, 4, 5].indexOf(stars) < 0) return json_({ error: 'bad' });

    var cache = CacheService.getScriptCache(), recent = Number(cache.get('recent') || 0);
    if (recent >= 60) return json_({ error: 'wait' });                      // at most about 60 reviews in 10 minutes
    cache.put('recent', String(recent + 1), 600);

    var sheet = sheet_(), rows = rows_(sheet), at = 0;
    rows.forEach(function (r, i) { if (r[1] === game && r[6] === device) at = i + 2; });
    if (!at && rows.length >= 3000) return json_({ error: 'full' });
    if (at) sheet.getRange(at, 1, 1, 5).setValues([[new Date(), game, text_(name), stars, text_(comment)]]);   // same person, same game: update it
    else sheet.appendRow([new Date(), game, text_(name), stars, text_(comment), '', device]);
    SpreadsheetApp.flush();
    return json_({ ok: true, reviews: list_() });
  } catch (err) {
    return json_({ error: 'failed' });
  } finally {
    lock.releaseLock();
  }
}

/** What the site shows, newest first. The device column is never sent. */
function list_() {
  return rows_(sheet_()).filter(function (r) {
    return r[1] && r[2] !== '' && Number(r[3]) >= 1 && Number(r[3]) <= 5 && String(r[5]).trim() === '';
  }).map(function (r) {
    var d = new Date(r[0]);
    return { g: String(r[1]), n: String(r[2]), s: Number(r[3]), c: String(r[4]), t: isNaN(d) ? 0 : d.getTime() };
  }).sort(function (a, b) { return b.t - a.t; });
}

function rows_(sheet) {
  var last = sheet.getLastRow();
  return last < 2 ? [] : sheet.getRange(2, 1, last - 1, HEAD.length).getValues();
}

function sheet_() {
  var props = PropertiesService.getScriptProperties(), id = props.getProperty('sheet');
  if (id) return SpreadsheetApp.openById(id).getSheets()[0];
  var book = SpreadsheetApp.create("Zac's Games reviews"), sheet = book.getSheets()[0];
  sheet.appendRow(HEAD);
  sheet.setFrozenRows(1);
  props.setProperty('sheet', book.getId());
  return sheet;
}

function clean_(s, max) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim().slice(0, max); }
function text_(s) { return /^[=+\-@']/.test(s) ? "'" + s : s; }             // never a formula
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
