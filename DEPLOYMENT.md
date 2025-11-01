# Deploying to Vercel

This guide shows you how to deploy your Kanban board to Vercel. Vercel is a great choice for React apps because it:
- Automatically detects Vite/React projects
- Provides free hosting with HTTPS
- Automatically deploys when you push to GitHub
- Has a simple setup process

## Method 1: Deploy via Vercel Website (Easiest)

### Step 1: Sign up/Login to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign up or log in (you can use your GitHub account)

### Step 2: Import Your Repository
1. Click **"Add New..."** → **"Project"**
2. You'll see your GitHub repositories listed
3. Find and select **"Kanban"** repository
4. Click **"Import"**

### Step 3: Configure Project Settings
Vercel should auto-detect your Vite project, but verify these settings:
- **Framework Preset:** Vite (should be auto-detected)
- **Root Directory:** `./` (leave as default)
- **Build Command:** `npm run build` (should be auto-filled)
- **Output Directory:** `dist` (should be auto-filled)
- **Install Command:** `npm install` (should be auto-filled)

### Step 4: Deploy
1. Click **"Deploy"**
2. Wait 1-2 minutes for the build to complete
3. Once done, you'll get a live URL like: `kanban-xyz123.vercel.app`
4. Click the URL to see your deployed app!

### Step 5: Automatic Deployments (Bonus)
- Every time you push to your `main` branch, Vercel automatically rebuilds and deploys
- You'll get a new preview URL for each deployment
- Your production URL stays stable

---

## Method 2: Deploy via Vercel CLI

### Prerequisites
- Node.js installed
- Vercel account

### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

### Step 2: Login to Vercel
```bash
vercel login
```
This will open your browser to authenticate.

### Step 3: Deploy
```bash
vercel
```

You'll be prompted with:
1. **Set up and deploy?** → Yes
2. **Which scope?** → Select your account
3. **Link to existing project?** → No (first time) or Yes (if updating)
4. **What's your project's name?** → `kanban` (or press Enter)
5. **In which directory is your code located?** → `./` (press Enter)

### Step 4: Production Deploy
For production deployment (not preview):
```bash
vercel --prod
```

---

## Method 3: Quick Deploy Button

Add this to your README.md:

```markdown
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/sak797/Kanban)
```

Clicking this button will automatically set up and deploy your project!

---

## Troubleshooting

### Build Fails
If the build fails:
1. Check the build logs in Vercel dashboard
2. Make sure all dependencies are in `package.json` (not just `devDependencies`)
3. Verify your `npm run build` command works locally first

### Local Build Test
Test your build locally before deploying:
```bash
npm run build
```
This should create a `dist` folder. If this fails locally, it will fail on Vercel too.

### Environment Variables
If you need environment variables (not needed for this project):
1. Go to your project settings in Vercel dashboard
2. Navigate to **Environment Variables**
3. Add your variables there

---

## Custom Domain (Optional)

1. Go to your project in Vercel dashboard
2. Click **Settings** → **Domains**
3. Add your custom domain
4. Follow the DNS configuration instructions

---

## What Gets Deployed

When you deploy:
- Vercel runs `npm install` to install dependencies
- Then runs `npm run build` to create the production build
- The `dist` folder contents are served to users
- Your app is available at a Vercel URL (free tier: `yourproject.vercel.app`)

---

## Updating Your Deployment

### Automatic (Recommended)
Just push to GitHub! Vercel will automatically detect changes and redeploy.

### Manual
```bash
vercel --prod
```

---

## Need Help?

- [Vercel Documentation](https://vercel.com/docs)
- [Vercel Discord Community](https://vercel.com/discord)
- Check your deployment logs in the Vercel dashboard

---

**Happy Deploying! 🚀**

