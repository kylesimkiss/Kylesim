# Environment Variables for Render Deployment

Copy these environment variables into your Render dashboard. Replace the placeholder values with your actual credentials.

## Required Variables

### Database
- **DATABASE_URL**: MySQL connection string
  - Format: `mysql://user:password@host:3306/database`
  - Get from: PlanetScale, Railway, or your database provider

### Authentication
- **JWT_SECRET**: Secret key for signing session tokens
  - Generate: `openssl rand -base64 32`
  - Keep this secret and don't share it

### OAuth Configuration
- **VITE_APP_ID**: Your OAuth application ID
- **OAUTH_SERVER_URL**: OAuth server base URL
- **VITE_OAUTH_PORTAL_URL**: OAuth login portal URL
- **OWNER_OPEN_ID**: Your user ID from OAuth provider
- **OWNER_NAME**: Your name (any string)

### Manus APIs (if using Manus services)
- **BUILT_IN_FORGE_API_URL**: Manus API endpoint
- **BUILT_IN_FORGE_API_KEY**: Manus API key (server-side)
- **VITE_FRONTEND_FORGE_API_KEY**: Manus API key (client-side)
- **VITE_FRONTEND_FORGE_API_URL**: Manus API endpoint (client-side)

### Analytics
- **VITE_ANALYTICS_ENDPOINT**: Analytics service URL
- **VITE_ANALYTICS_WEBSITE_ID**: Your website ID in analytics service

### App Configuration
- **VITE_APP_TITLE**: Website title (e.g., "Pink Ash Club")
- **VITE_APP_LOGO**: URL to your logo image

## How to Add to Render

1. Go to your Render service dashboard
2. Click **Environment** in the left sidebar
3. Click **Add Environment Variable**
4. Enter the key and value
5. Click **Save**
6. Render will automatically redeploy with new variables

## Security Notes

- Never commit `.env` files to Git
- Keep API keys and secrets private
- Rotate secrets regularly
- Use different keys for development and production
- Use Render's secret management instead of hardcoding values
