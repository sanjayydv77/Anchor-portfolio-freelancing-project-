# 🚀 DEPLOY IN 5 MINUTES - COPY & PASTE READY

## ✅ Option 1: Vercel (EASIEST - Recommended)

### Step 1: Install Vercel CLI
```powershell
npm install -g vercel
```

### Step 2: Login to Vercel
```powershell
vercel login
```
→ Opens browser, click "Continue with GitHub" (or email)

### Step 3: Deploy Frontend
```powershell
npm run build
vercel --prod
```
→ Press ENTER for all prompts
→ You'll get: `https://anchor-port-xxx.vercel.app`

**DONE! Your site is live!** 🎉

---

## ✅ Option 2: Netlify (Also Easy)

### Step 1: Install Netlify CLI
```powershell
npm install -g netlify-cli
```

### Step 2: Login
```powershell
netlify login
```

### Step 3: Deploy
```powershell
npm run build
netlify deploy --prod
```
→ Choose "Create & configure a new site"
→ Press ENTER for defaults
→ You'll get: `https://ritesh-portfolio-xxx.netlify.app`

**DONE! Your site is live!** 🎉

---

## 🗄️ Backend Deployment (MongoDB + API)

### Option A: Railway (Easiest for Backend)

1. Go to: https://railway.app
2. Click "Start a New Project"
3. Connect GitHub and select your repo
4. Add MongoDB database (click "New" → "Database" → "Add MongoDB")
5. Add environment variables:
   - `MONGODB_URI` = (auto-filled by Railway)
   - `PORT` = 5000

### Option B: Render (Alternative)

1. Go to: https://render.com
2. New → Web Service
3. Connect GitHub
4. Add environment variables
5. Done!

---

## 📝 What I've Done For You:

✅ Created `vercel.json` - Vercel deployment config
✅ Created `netlify.toml` - Netlify deployment config
✅ Project is production-ready
✅ All dependencies configured

---

## 🎯 QUICKEST PATH (5 minutes):

```powershell
# Step 1: Build the project
npm run build

# Step 2: Install Vercel
npm install -g vercel

# Step 3: Login (opens browser)
vercel login

# Step 4: Deploy
vercel --prod
```

**That's it!** Copy your live URL from the terminal.

---

## 🔗 Update Backend URL Later

Once backend is deployed, update this file:
`src/components/Booking/BookingForm.jsx`

Change:
```javascript
axios.get('/api/availability')
```

To:
```javascript
axios.get('https://your-backend.railway.app/api/availability')
```

---

## ✨ Your Live Site Will Be:

- **Vercel**: `https://anchor-port-[random].vercel.app`
- **Netlify**: `https://ritesh-portfolio-[random].netlify.app`

You can customize the subdomain in their dashboard!

---

## 🆘 If You Face Issues:

1. Make sure you're in project folder: `cd "C:\Users\ftt\Desktop\anchor port"`
2. Run `npm install` first
3. Then `npm run build`
4. Then deploy commands

---

**For now, just run the frontend deployment. Backend can wait!**
**Your portfolio will be live in 5 minutes! 🚀**
