# Deploying to Vercel - Step by Step

## Method 1: Using Vercel CLI (Easiest) ⭐

### Step 1: Install Vercel CLI
Open Terminal and run:
```bash
npm install -g vercel
```

If you don't have Node.js/npm installed, download it from [nodejs.org](https://nodejs.org)

### Step 2: Navigate to your project
```bash
cd /Users/ericdeng/Desktop/my-assistant
```

### Step 3: Deploy
```bash
vercel
```

### Step 4: Follow the prompts
- **Set up and deploy?** → Yes
- **Which scope?** → Your account
- **Link to existing project?** → No
- **Project name?** → Press Enter (or type a name)
- **Directory?** → Press Enter (uses current directory)
- **Override settings?** → No

### Step 5: Done! 🎉
You'll get a URL like: `https://your-project-name.vercel.app`

---

## Method 2: Using Vercel Web Interface (GitHub Required)

### Step 1: Create GitHub Repository
1. Go to [github.com](https://github.com) and create a new repository
2. Name it (e.g., `gemini-chat`)
3. Make it public
4. Don't initialize with README

### Step 2: Push your code to GitHub
```bash
cd /Users/ericdeng/Desktop/my-assistant
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/gemini-chat.git
git push -u origin main
```
(Replace `YOUR_USERNAME` with your GitHub username)

### Step 3: Import to Vercel
1. Go to [vercel.com](https://vercel.com) and sign up/login
2. Click **"Add New..."** → **"Project"**
3. Click **"Import Git Repository"**
4. Select your GitHub repository
5. Click **"Deploy"**

### Step 4: Done! 🎉
Your site will be live automatically!

---

## Updating Your Site

### If using CLI:
```bash
cd /Users/ericdeng/Desktop/my-assistant
vercel --prod
```

### If using GitHub:
Just push changes:
```bash
git add .
git commit -m "Update"
git push
```
Vercel will automatically redeploy!

---

## Custom Domain (Optional)

1. Go to your project on Vercel dashboard
2. Click **Settings** → **Domains**
3. Add your custom domain
4. Follow DNS setup instructions

---

## Environment Variables (For API Key Security)

If you want to hide your API key:

1. Go to your project on Vercel dashboard
2. Click **Settings** → **Environment Variables**
3. Add:
   - **Name:** `GEMINI_API_KEY`
   - **Value:** Your API key
   - **Environment:** Production, Preview, Development
4. Click **Save**

Then update `script.js` to use it (requires a build step or client-side reading).

---

## That's it!

Your site will be live on Vercel with:
- ✅ Free HTTPS
- ✅ Global CDN
- ✅ Automatic deployments
- ✅ Custom domain support

