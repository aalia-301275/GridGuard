# GridGuard — Setup Guide (Cloud Supabase + Node.js)

## What you need

* Node.js installed ([https://nodejs.org](https://nodejs.org) — download LTS version)
* A browser to access the application link or run files locally

---

## Step 1 — Project Directory Layout

Make sure your project workspace matches the modern decoupled repository structure:

```
gridguard_xampp/
├── frontend/
│   ├── index.html        (Web UI interface layout)
│   └── ...               (CSS/JS styling and asset logics)
└── backend/
    ├── server.js         (Express middleware framework)
    ├── db.js             (Supabase Cloud connection client)
    ├── .env              (Secure database key configurations)
    ├── package.json      (Node runtime tracking registry)
    └── routes/
        ├── auth.js       (Supabase secure user auth engine)
        ├── scenarios.js  (Grid scenario cloud CRUD controller)
        └── bill.js       (SEC utility calculation router)

```

---

## Step 2 — Environment System Configuration (`.env`)

Create or update the `.env` configuration file inside your `/backend` directory. This file holds the gateway keys that safely connect your local server straight to your remote cloud database layer:

```env
PORT=3000
JWT_SECRET=gridguard_secret_key_change_this

SUPABASE_URL=https://esxikgwgtdrhxxasbwa.supabase.co
SUPABASE_SERVICE_KEY=YOUR_SECURE_SUPABASE_SERVICE_ROLE_KEY

```

> ⚠️ **Security Warning:** Keep the `SUPABASE_SERVICE_KEY` secret. Do not post or expose this token publicly, as it grants admin bypass management rights to your database schemas.

---

## Step 3 — Install App Packages

Open your system terminal or command prompt inside the project's backend directory and run the initialization commands:

```bash
cd backend
npm install

```

This download pipeline automatically pulls down the runtime dependencies listed in your `package.json`, including the `@supabase/supabase-js` database driver client and the `uuid` package tracking identifiers.

---

## Step 4 — Launch the Backend Server Pipeline

With your environmental variables mapped out and packages deployed, initialize the application execution runtime:

```bash
npm run dev

```

Upon a successful hand-shake initialization sequence, your command console will display the following live logs:

```text
[nodemon] starting `node server.js`
Supabase cloud database connected successfully.

GridGuard running at http://localhost:3000
Health check:        http://localhost:3000/api/health

```

---

## Step 5 — Run and Evaluate the Application Interface

Because modern browsers block cross-network communication between public cloud deployments (`https://grid-guard-inky.vercel.app`) and local network loopback addresses (`http://localhost:3000`), use the local workspace flow to perform evaluations and demo submissions seamlessly:

1. Keep your backend terminal window running (`npm run dev`).
2. Navigate into your local `/frontend/` folder in your file explorer.
3. Double-click **`index.html`** to load it directly in your web browser.
4. Interact with the signup, authorization dashboard, power simulation variables, and utility track sheets. Every submission will record securely to your cloud database cluster in real-time.

---

## System API Routing Framework

| Protocol Method | Routing Endpoint | Secure JWT Filter | Cloud Database Target |
| --- | --- | --- | --- |
| **POST** | `/api/auth/register` | No | `gridguard_users` |
| **POST** | `/api/auth/login` | No | `gridguard_users` |
| **GET** | `/api/auth/me` | **Yes** | Identity Matching Validation |
| **POST** | `/api/scenarios` | **Yes** | `gridguard_scenarios` (Insert) |
| **GET** | `/api/scenarios` | **Yes** | `gridguard_scenarios` (Query) |
| **DELETE** | `/api/scenarios/:id` | **Yes** | `gridguard_scenarios` (Remove) |
| **POST** | `/api/bill` | **Yes** | `gridguard_bills` (Upsert logic) |
| **GET** | `/api/bill` | **Yes** | `gridguard_bills` (Read) |
| **GET** | `/api/health` | No | Operational Infrastructure Check |