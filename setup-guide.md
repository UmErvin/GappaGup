# GappaGup — setup guide

Three things to connect before the site is live: the Google Sheet backend, WhatsApp notifications, and your domain.

## 1. Google Sheet + Apps Script (order storage)

1. Create a new Google Sheet — name it something like "GappaGup Orders".
2. Go to **Extensions > Apps Script**.
3. Delete the default code and paste in the contents of `apps-script.gs`.
4. Fill in the values at the top (see step 2 below for the WhatsApp API keys).
5. Click **Deploy > New deployment**.
   - Type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
6. Click **Deploy**, authorize the permissions it asks for, then copy the **Web app URL** it gives you.
7. Open `index.html`, find this line near the bottom:
   ```
   const SCRIPT_URL = "PASTE_YOUR_APPS_SCRIPT_WEB_APP_URL_HERE";
   ```
   Replace it with the URL you copied.

Every order will now appear as a new row in the Sheet, live, viewable by both of you from your phones.

## 2. Order notifications (Discord webhook)

Telegram is blocked in Pakistan and CallMeBot proved unreliable, so we're using a Discord webhook instead — no rate limits, no expiring sessions, works instantly.

**One-time setup:**
1. If you don't already have one, create a Discord server: open Discord, click the **+** on the left sidebar, choose **Create My Own**, name it something like "GappaGup"
2. Create a channel for orders, e.g. **#new-orders**
3. Click the **gear icon** next to the channel name → **Integrations** → **Webhooks** → **New Webhook**
4. Name it (e.g. "Order Bot"), then click **Copy Webhook URL**
5. In `apps-script.gs`, paste that URL into `DISCORD_WEBHOOK_URL`
6. Redeploy (Deploy > Manage deployments > Edit > New version)
7. Invite your fiancée to the server: right-click the server name → **Invite People** → send her the link

Once she joins and turns on notifications for that channel (or the server), you'll both get an instant ping the moment a new order comes in — on desktop, mobile, wherever Discord is open.

Email notifications stay on as well, so nothing is ever missed even if a notification gets dismissed.

## 3. Payment details

Payment is already set to your JazzCash/EasyPaisa number (0327-3349835, Muhammad Umer Ahmed). If you want to add a real bank account too, open `index.html`, find `PAY_DETAILS`, and replace the `Bank` placeholder.

## 4. Adding real photos (menu + gallery)

The site is already wired to show real photos the moment you add them — no code changes needed.

1. Create a folder named `images` in the same place as `index.html`.
2. Drop in photos using these exact filenames:
   - `single-box.jpg`, `2-dozen.jpg`, `3-dozen.jpg`, `gen-z-chart.jpg` — for the menu
   - `gallery-1.jpg` through `gallery-6.jpg` — for the "From our kitchen" gallery
3. Refresh the page — each photo replaces its placeholder automatically. Any slot without a photo just keeps showing its placeholder, so nothing breaks.

The gallery section also links out to your Instagram (instagram.com/gappa.gup) with a "Follow us" button.

## 5. Domain (Namecheap student offer)

1. Claim your free student domain on Namecheap.
2. Host the site for free on **Netlify** or **GitHub Pages** — upload `index.html`, `logo.svg`, and your `images` folder together, keeping the same file/folder names.
3. In your hosting provider's settings, point your Namecheap domain to it (both offer simple DNS instructions during setup).

## Daily use

- New orders land as rows in your Sheet **and** email both of you **and** ping your Discord channel instantly.
- Change the "Status" column in the Sheet (e.g. New → Confirmed → Delivered) to track where each order is.
- Payment proof (transaction ID) shows in its own column — cross-check before marking as confirmed.
- Since the Sheet's column headers were already created from an earlier test order, and the address field changed (now Street / Building / Area / Notes instead of one Address column), delete that old header row once and let the next order recreate it — or manually rename/add the columns to match.

## Note on notification reliability

Discord webhooks don't expire and have no daily message limits, so this should be the most stable option yet. Make sure Discord notifications are turned on for the #new-orders channel on both your phones (tap the channel → notification bell icon → "All Messages") so you don't miss anything even with the app in the background.

