# Step-by-Step: GitHub + Vercel Setup

## ✅ Step 1: Git is Ready!
Your local git repository is already set up and committed.

---

## 📝 Step 2: Create GitHub Repository

1. **Go to GitHub:**
   - Open [github.com](https://github.com) in your browser
   - Sign in (or create an account if needed)

2. **Create New Repository:**
   - Click the **"+"** icon in the top right
   - Select **"New repository"**

3. **Repository Settings:**
   - **Repository name:** `gemini-chat` (or any name you like)
   - **Description:** (optional) "iMessage-style chat interface for Gemini AI"
   - **Visibility:** Choose **Public** (required for free Vercel)
   - **DO NOT** check "Initialize with README" (we already have files)
   - **DO NOT** add .gitignore or license (we already have them)
   - Click **"Create repository"**

4. **Copy the repository URL:**
   - GitHub will show you a page with setup instructions
   - Copy the HTTPS URL (looks like: `https://github.com/YOUR_USERNAME/gemini-chat.git`)

---

## 🚀 Step 3: Push Code to GitHub

**Run these commands in your terminal:**

```bash
cd /Users/ericdeng/Desktop/my-assistant
git remote add origin https://github.com/YOUR_USERNAME/gemini-chat.git
git push -u origin main
```

**Replace `YOUR_USERNAME` with your actual GitHub username!**

You'll be prompted to enter your GitHub credentials:
- **Username:** Your GitHub username
- **Password:** Use a Personal Access Token (not your password)
  - If you need one: GitHub → Settings → Developer settings → Personal access tokens → Generate new token
  - Give it `repo` permissions

---

## 🌐 Step 4: Deploy to Vercel

1. **Go to Vercel:**
   - Open [vercel.com](https://vercel.com) in your browser
   - Sign up or log in (you can use your GitHub account for easy login)

2. **Import Project:**
   - Click **"Add New..."** button
   - Select **"Project"**
   - Click **"Import Git Repository"**
   - You'll see your GitHub repositories listed
   - Find and click **"Import"** next to your `gemini-chat` repository

3. **Configure Project:**
   - **Project Name:** Keep default or change it
   - **Framework Preset:** Select **"Other"** (it's a static site)
   - **Root Directory:** Leave as `./` (default)
   - **Build Command:** Leave empty (no build needed)
   - **Output Directory:** Leave empty (serves root files)
   - Click **"Deploy"**

4. **Wait for Deployment:**
   - Vercel will deploy your site (takes ~30 seconds)
   - You'll see a success message with your live URL!

---

## 🎉 Step 5: Your Site is Live!

Your site will be available at:
- **Production URL:** `https://your-project-name.vercel.app`
- **Automatic HTTPS:** ✅ Included
- **Global CDN:** ✅ Included

---

## 🔄 Future Updates

Whenever you make changes:

```bash
cd /Users/ericdeng/Desktop/my-assistant
git add .
git commit -m "Your update message"
git push
```

Vercel will **automatically redeploy** your site! 🚀

---

## 💡 Tips

- **Custom Domain:** Add your own domain in Vercel project settings
- **Environment Variables:** Add API keys securely in Vercel settings (if needed)
- **Preview Deployments:** Every git push creates a preview URL for testing

---

## Need Help?

If you run into issues:
- **GitHub authentication:** Use Personal Access Token instead of password
- **Vercel not finding repo:** Make sure the GitHub repo is **Public**
- **Build errors:** Since it's a static site, there shouldn't be any!

