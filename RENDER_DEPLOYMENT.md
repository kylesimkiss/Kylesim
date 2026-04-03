# Deploy Pink Ash Club to Render

This guide walks you through deploying your Pink Ash Club website to Render.

## Prerequisites

1. A Render account (free at https://render.com)
2. A GitHub repository with this code pushed
3. Your environment variables ready

## Step 1: Push Code to GitHub

```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "Initial commit"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/pink-ash-club.git
git branch -M main
git push -u origin main
```

## Step 2: Create Render Account & Connect GitHub

1. Go to https://render.com and sign up
2. Click **"New +"** → **"Web Service"**
3. Select **"Build and deploy from a Git repository"**
4. Connect your GitHub account
5. Select the `pink-ash-club` repository

## Step 3: Configure Deployment Settings

The `render.yaml` file in your project handles most configuration. Render will:
- Use Node.js runtime
- Run `pnpm install && pnpm build` during build
- Start with `node dist/index.js`
- Use the free tier (750 hours/month)

## Step 4: Set Environment Variables

In the Render dashboard, add these environment variables:

| Variable | Value | Where to Get |
|----------|-------|--------------|
| `DATABASE_URL` | Your MySQL connection string | From your database provider |
| `JWT_SECRET` | A random secret string | Generate: `openssl rand -base64 32` |
| `VITE_APP_ID` | Your OAuth app ID | From Manus or your OAuth provider |
| `OAUTH_SERVER_URL` | OAuth server URL | From your OAuth provider |
| `VITE_OAUTH_PORTAL_URL` | OAuth portal URL | From your OAuth provider |
| `OWNER_OPEN_ID` | Your user ID | From your OAuth provider |
| `OWNER_NAME` | Your name | Any string |
| `BUILT_IN_FORGE_API_URL` | Manus API URL | From Manus dashboard |
| `BUILT_IN_FORGE_API_KEY` | Manus API key | From Manus dashboard |
| `VITE_FRONTEND_FORGE_API_KEY` | Frontend API key | From Manus dashboard |
| `VITE_FRONTEND_FORGE_API_URL` | Frontend API URL | From Manus dashboard |

## Step 5: Deploy

1. Click **"Create Web Service"**
2. Render will automatically build and deploy your site
3. Your site will be live at `https://pink-ash-club.onrender.com` (or custom domain)

## Step 6: Set Up Custom Domain (Optional)

1. In Render dashboard, go to **Settings** → **Custom Domain**
2. Add your domain (e.g., `pinkashclub.com`)
3. Update your domain's DNS records to point to Render

## Database Setup

Your site needs a MySQL database. Options:

### Option A: Use PlanetScale (Recommended - Free)
1. Go to https://planetscale.com
2. Create a free MySQL database
3. Copy the connection string
4. Paste it as `DATABASE_URL` in Render

### Option B: Use Railway Database
1. Go to https://railway.app
2. Create a MySQL database
3. Copy the connection string
4. Paste it as `DATABASE_URL` in Render

## Troubleshooting

### Build fails with "pnpm not found"
- Render uses npm by default. Add this to `render.yaml`:
```yaml
buildCommand: npm install -g pnpm && pnpm install && pnpm build
```

### Database connection errors
- Verify `DATABASE_URL` is correct
- Check database credentials and firewall rules
- Ensure database is accessible from Render's IP

### Port errors
- Render automatically assigns a port via `process.env.PORT`
- The server already uses this, so no changes needed

### OAuth not working
- Verify OAuth redirect URI is set to `https://your-render-domain.onrender.com/api/oauth/callback`
- Update OAuth provider settings with new domain

## Monitoring

1. View logs: **Logs** tab in Render dashboard
2. Monitor performance: **Metrics** tab
3. Set up alerts: **Alerts** tab

## Scaling

As your site grows:
- **Paid tier**: $7/month for more resources
- **Database scaling**: Upgrade to paid PlanetScale or Railway plan
- **CDN**: Add Cloudflare for faster global delivery

## Support

- Render docs: https://render.com/docs
- Email support: support@render.com
- Community: https://render.com/community
