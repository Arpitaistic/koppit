# KOPPIT*

## Tech stack
| Part | Uses |
|---|---|
| frontend | React, Vite, plain CSS, Google Fonts. Source is in `frontend/src` |
| backend | Node.js, Express, bcrypt password hashing, JWT session cookie |
| database | MongoDB (hosted on Atlas) |

The frontend calls `/api/...`. If no backend answers, it runs in demo mode and keeps data in the browser only.

## 1. Open in VS Code
1. Install Node.js (version 22.9 or newer, LTS recommended), Git and VS Code.
2. Unzip the download, then in VS Code choose File > Open Folder and pick `koppit`.

## 2. Create the database (MongoDB Atlas)
1. Sign up at mongodb.com/atlas and create a **Free** cluster.
2. Under Database Access, add a database user with a strong password.
3. Under Network Access, add your current IP address.
4. Press **Connect > Drivers** and copy the connection string. Put your password in place of `<db_password>`.
5. In `backend`, copy `.env.example` to a new file named `.env`.
6. Paste the string as `MONGODB_URI`. Set `JWT_SECRET` to a long random value. To make one:
   `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`

## 3. Run it on your laptop
Open Terminal > New Terminal:

    cd frontend
    npm install
    npm run build
    cd ../backend
    npm install
    npm run db:setup
    npm start

Open http://localhost:3000. Do not use Live Server; accounts and orders need the backend.

## 4. Put it on GitHub
Create an **empty** repository on github.com (no README). Then, from the `koppit` folder:

    git init
    git add .
    git status        # backend/.env must NOT be listed
    git commit -m "KOPPIT first version"
    git branch -M main
    git remote add origin https://github.com/YOUR-NAME/koppit.git
    git push -u origin main

## 5. Backend on Render
1. New > Web Service, then connect the repository.
2. Root Directory: `backend`
3. Build Command: `npm install`
4. Start Command: `npm start`
5. Instance type: Free
6. Environment variables: `MONGODB_URI`, `JWT_SECRET`, and `NODE_ENV` = `production`
7. Deploy, then open `https://YOUR-BACKEND.onrender.com/api/health`. It should show `{"ok":true}`.

Render also needs access to the database. In Render, open the service and press **Connect > Outbound** to see its IP ranges, then add each one under Network Access in Atlas. Redeploy if the first try failed.

## 6. Frontend on Vercel
1. In `frontend/vercel.json`, replace `YOUR-BACKEND` with your Render name. Then:

       git add .
       git commit -m "Connect frontend to backend"
       git push

2. On vercel.com: Add New > Project, import the repository.
3. Root Directory: `frontend`. Framework Preset: **Vite**.
4. Deploy. Open the Vercel address and create a test account. Always use this address, not the Render one.

## Good to know
- Render's free service sleeps after 15 idle minutes and takes about a minute to wake. Until then the site may load in demo mode, so refresh after a minute.
- Vercel's free Hobby plan is for non-commercial use. A shop that really sells needs a paid plan or another host.
- Not included: Google sign-in, password reset, email checks, stock tracking and an admin page.

## Order confirmation emails
1. Sign up at brevo.com and verify your sender email address.
2. Create an API key.
3. Set BREVO_API_KEY and MAIL_FROM in backend/.env, and in Render under Environment.

## Online payments (test mode)
Create test API keys at dashboard.razorpay.com, then set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in backend/.env and in Render under Environment.
