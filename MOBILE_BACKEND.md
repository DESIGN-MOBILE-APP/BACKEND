# Design CRM — Backend (mobile copy)

This is a copy of the existing **Design CRM backend** (`design_crm/Backend`). It is **not** a new
backend and **not** a new database — it connects to the **same MongoDB** and uses the **same
`JWT_SECRET`** as the live Design web app, so tokens and data are fully shared.

- **Database:** MongoDB Atlas, database `salescrm` (shared Tesco cluster). Design collections are
  prefixed `design_*` (e.g. `design_users`, `design_requests`). Same `MONGO_URI` as the web app.
- **Auth:** same JWT secret, so a login from the mobile app or the web app works on either.
- **API:** identical routes under `/api` (auth, requests, designers, documents, drawings, boqs,
  submittals, revisions, activities, notifications, files, stats).

## Running

```bash
cd "F:\DESIGN TESCO\DESIGN MOBILE APP\Backend"
npm install
npm run dev     # nodemon, or: npm start
```

The mobile app (`../Frontend`) points at the **deployed** backend
(`https://design.tescomanagement.com/api`) by default, so you usually do **not** need to run this
copy. Run it only for local development.

> If you run this alongside the web backend on the same machine, change `PORT` in `.env`
> (the web backend uses `5006`) and set the Frontend's `app.json → expo.extra.apiUrl` to
> `http://<your-LAN-ip>:<port>` so the phone can reach it.

**Do not change** `MONGO_URI` or `JWT_SECRET` — they must stay identical to the web app so the
mobile and web portals share one database and one set of logins.
