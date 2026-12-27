# Deploy Hudson Software Studio to Render.com (Free Live HTTPS URL — 2 Minutes)

This folder (`00-studio-storefront-website`) is **100% cloud-ready for Render.com**:
- Binds to `0.0.0.0` and reads Render's automatic `PORT`
- Includes `render.yaml` (auto-configures Node 20, Free plan, `node server.mjs`, and `/health`)
- Includes live cloud-hosted tools at `/tool/<appId>` so every button works from any phone or laptop worldwide!

## Step 1: Upload This Folder to GitHub (No Terminal Needed!)
1. Go to **https://github.com** and sign in (or create a free account).
2. Click the **`+`** icon (top right) → **New repository**.
3. Name it **`hudson-software-studio`**, choose **Private** (keeps your backend code hidden!), and click **Create repository**.
4. On the next page, click **"uploading an existing file"**.
5. Drag and drop ALL files from `00-studio-storefront-website` (`package.json`, `render.yaml`, `server.mjs`, `subscription-guard.mjs`, and the `public` folder) — make sure `public/index.html`, `public/portal.html`, `public/admin.html`, `public/tool.html`, and `public/styles.css` are uploaded inside `public/`.
   *(Or if using Git on your PC, simply run: `git remote add origin https://github.com/YOUR_USERNAME/hudson-software-studio.git` then `git push -u origin main`.)*
6. Click **Commit changes**.

## Step 2: Deploy Free on Render.com (1 Minute)
1. Go to **https://render.com** and click **Get Started for Free** → sign in with your **GitHub** account.
2. Click **New +** (top right) → **Web Service**.
3. Select your **`hudson-software-studio`** repository and click **Connect**.
4. Confirm these settings (most auto-fill):
   - **Runtime:** `Node`
   - **Build Command:** *(leave completely blank)*
   - **Start Command:** `node server.mjs`
   - **Instance Type:** **Free ($0/month)**
5. Click **Deploy Web Service**.

In ~45 seconds, Render gives you a live public HTTPS link like:
**`https://hudson-software-studio.onrender.com`**

Anyone on an iPhone, Android, Mac, or Windows PC can visit it immediately:
- **Public Storefront & Bundle Calculator:** `https://your-url.onrender.com`
- **Subscriber Portal (Demo login: `demo@realestate.nyc` / `demo1234`):** `https://your-url.onrender.com/portal`
- **Admin Billing Kill-Switch & Leads:** `https://your-url.onrender.com/admin`
