/*
  GappaGup order backend.
  Paste this into Google Apps Script (Extensions > Apps Script) inside
  the Google Sheet you want orders saved to.
  Full setup steps are in setup-guide.md
*/

// ---- FILL THESE IN ----
// Discord webhook URL for instant order notifications (see setup-guide.md)
const DISCORD_WEBHOOK_URL = "PASTE_YOUR_DISCORD_WEBHOOK_URL";
const NOTIFY_EMAILS = ["you@example.com", "fiancee@example.com"];
// ------------------------

function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = JSON.parse(e.postData.contents);

  // Add header row once, if the sheet is empty
  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Timestamp", "Order No", "Name", "Phone",
      "Street address", "Building/House", "Area details", "Notes",
      "Delivery time", "Items", "Add-ons", "Total (Rs)",
      "Payment method", "Transaction ID", "Status"
    ]);
  }

  sheet.appendRow([
    data.timestamp, data.orderNo, data.name, data.phone,
    data.street, data.building, data.area, data.notes,
    data.deliveryTime, data.items, data.addons, data.total,
    data.paymentMethod, data.transactionId, "New"
  ]);

  const fullAddress = data.street + ", " + data.building + ", " + data.area;

  const message =
    "New GappaGup order #" + data.orderNo + "\n" +
    "Name: " + data.name + "\n" +
    "Phone: " + data.phone + "\n" +
    "Address: " + fullAddress + "\n" +
    (data.notes ? "Notes: " + data.notes + "\n" : "") +
    "Delivery time: " + data.deliveryTime + "\n" +
    "Items: " + data.items + (data.addons ? " | Add-ons: " + data.addons : "") + "\n" +
    "Total: Rs " + data.total + "\n" +
    "Payment: " + data.paymentMethod + (data.transactionId ? " (Txn: " + data.transactionId + ")" : "");

  sendDiscordNotification(message);
  sendEmailNotification("New GappaGup order #" + data.orderNo, message);

  return ContentService.createTextOutput(JSON.stringify({ result: "success" }))
    .setMimeType(ContentService.MimeType.JSON);
}

function sendDiscordNotification(text) {
  if (DISCORD_WEBHOOK_URL.includes("https://ptb.discord.com/api/webhooks/1523561935029800980/92HJLAnf6uniMgjXOjqy9Uzq25NED3V2j-JGgE27FUFgiRHbvAIT7uP6mQMbY7wfwrkh")) return; // not set up yet
  UrlFetchApp.fetch(DISCORD_WEBHOOK_URL, {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify({ content: "🔔 " + text }),
    muteHttpExceptions: true
  });
}

function sendEmailNotification(subject, body) {
  NOTIFY_EMAILS.forEach(function(addr) {
    MailApp.sendEmail(addr, subject, body);
  });
}

