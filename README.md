# A2 Esports — Free Fire Scrims

A responsive static demo for squad registrations, built for GitHub Pages.

## Features
- Three team-entry tiers: ₹15 / ₹30 / ₹50.
- Published prize splits for 12-team, 48-player lobbies.
- Four-player squad registration with UID, IGN, real name, and optional role.
- Team/contact/time-slot validation and duplicate UID checks within a squad.
- Review step and pending-verification confirmation.
- Explicit demo mode; does not pretend to submit to Google Forms when integration is absent.

## Local preview
Open `index.html` in a browser, or run a local static server:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Google Forms integration

The repository is public. Do not add private credentials, access tokens, or service-account keys to frontend files.

### Recommended: Google Apps Script web app
Directly posting to Google Forms from a public static site is fragile: browser CORS restrictions can prevent the site from reading the response, and an opaque `no-cors` response cannot prove that a form entry was saved. Use a small Apps Script Web App you control as the endpoint.

1. Create a Google Form with fields for team name, leader, phone, optional WhatsApp, tier, time slot, and each player's UID, IGN, real name, and role.
2. Link the Form to a Google Sheet.
3. Create an Apps Script project attached to the Sheet.
4. Implement a `doPost(e)` handler that parses `e.postData.contents`, validates the required fields, writes a row to the linked Sheet (or forwards the record through an approved workflow), and returns JSON such as `{"success":true}`.
5. Deploy as a Web App and configure its access deliberately. Do not expose edit access to your sheet.
6. Copy the Web App `/exec` URL into `config/google-form-config.js`, set `mode: "apps-script"`, and set `endpoint`.
7. Update `js/google-form.js` if your deployment's CORS policy or response shape differs. Test with dummy records and verify the resulting Sheet row before accepting registrations.

If you want to submit directly to Google Forms, inspect the form's prefilled / response form HTML to discover its `formResponse` action and `entry.xxxxx` field names. Populate `directFormActionUrl` and map each property in `entries`; a direct public-browser integration may still fail or be unverifiable due to CORS. This demo intentionally does not claim success for an unverified response.

### Current state
The included configuration defaults to `mode: "demo"`. In demo mode, no Google Form submission takes place. Change it only after you have deployed and tested a real endpoint.

## Prize calculation

Each lobby has 12 teams; fee is per team.

| Entry/team | Collection | 60% organizer gross share | 40% prize pool |
|---:|---:|---:|---:|
| ₹15 | ₹180 | ₹108 | ₹72 |
| ₹30 | ₹360 | ₹216 | ₹144 |
| ₹50 | ₹600 | ₹360 | ₹240 |

Prize pool is distributed 1st / 2nd / 3rd as ₹40/₹20/₹12, ₹80/₹40/₹24, and ₹135/₹65/₹40. The organizer share is gross before costs, taxes, payment fees, or refunds. Confirm all applicable rules and obligations before operating paid competitions.

## GitHub Pages
1. Push the project to the `main` branch.
2. Open repository **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and `/ (root)`, then save.
5. Wait for GitHub Pages deployment. Project-site URL: https://agnihotriayush77.github.io/A2-Esports/

All links and asset paths are relative so the site works from a repository subpath.

## Before launch
- Replace contact details in `config/site-config.js`.
- Configure and test a real form endpoint.
- Publish slot dates, final rules, eligibility, tie-breakers, refunds, and prize payout terms.
- The current demo does not implement shared real-time slot capacity, payment collection, or staff admin verification. Those require a trusted backend and staff workflow.

## Affiliation
A2 Esports is an independent community project and is not affiliated with or endorsed by Garena or Free Fire.
