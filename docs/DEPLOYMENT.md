# 🚀 Travllr Deployment Guide

This guide covers free deployment options for the Travllr travel planning application.

## 📋 Prerequisites

Before deploying, ensure you have:

1. **GitHub Account** with your code pushed to a repository
2. **Database** - PostgreSQL instance (see Database Setup section)
3. **Environment Variables** configured for your target platform

## 🗄️ Database Setup

### Option 1: Neon (Recommended - Free Tier)

1. Go to [Neon.tech](https://neon.tech)
2. Sign up with GitHub
3. Create a new project
4. Copy the connection string
5. Use it as your `DATABASE_URL`

### Option 2: Supabase (Free Tier)

1. Go to [Supabase.com](https://supabase.com)
2. Create a new project
3. Go to Settings → Database
4. Copy the connection string
5. Replace `[YOUR-PASSWORD]` with your database password

### Option 3: Railway PostgreSQL

1. Create Railway account
2. Add PostgreSQL plugin to your project
3. Copy the connection string from the plugin

## 🔧 Environment Variables

Set these environment variables in your deployment platform:

```env
DATABASE_URL=postgresql://username:password@host:port/database
NODE_ENV=production
PORT=5000
SESSION_SECRET=your-super-secure-random-string-here
CORS_ORIGIN=https://yourdomain.com
```

## 🚀 Deployment Options

### 1. Railway (Recommended)

**Free Tier**: $5 credit per month, supports Node.js + PostgreSQL

#### Setup Steps:

1. **Sign up** at [Railway.app](https://railway.app)
2. **Connect GitHub** account
3. **Deploy from GitHub**:
   - Click "Deploy from GitHub repo"
   - Select your Travllr repository
   - Railway will auto-detect it's a Node.js app

4. **Add PostgreSQL**:
   - Click "Add Plugin" → PostgreSQL
   - Copy the connection string

5. **Set Environment Variables**:
   ```
   DATABASE_URL=<your-postgresql-url>
   NODE_ENV=production
   SESSION_SECRET=<random-secure-string>
   ```

6. **Configure Build Settings**:
   - Railway will automatically use your `package.json` scripts
   - Build command: `npm run build`
   - Start command: `npm start`

7. **Deploy**: Railway will automatically deploy when you push to main branch

#### Custom Domain (Optional):
- Go to Settings → Domains
- Add your custom domain
- Update DNS records as instructed

### 2. Render

**Free Tier**: Static sites free, web services $7/month after free credits

#### Setup Steps:

1. **Sign up** at [Render.com](https://render.com)
2. **Create Web Service**:
   - Connect GitHub repository
   - Name: `travllr`
   - Environment: `Node`
   - Build Command: `npm run build`
   - Start Command: `npm start`

3. **Add PostgreSQL Database**:
   - Create PostgreSQL database in Render
   - Copy the connection string

4. **Environment Variables**:
   ```
   DATABASE_URL=<your-postgresql-url>
   NODE_ENV=production
   SESSION_SECRET=<random-secure-string>
   ```

5. **Deploy**: Auto-deploys on git push

### 3. Vercel + External Database

**Free Tier**: Excellent for frontend, need external DB for backend

⚠️ **Note**: Vercel is primarily for frontend. For full-stack apps, use with external database.

#### Setup Steps:

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Configure for Vercel**:
   Create `vercel.json`:
   ```json
   {
     "version": 2,
     "builds": [
       {
         "src": "server/index.ts",
         "use": "@vercel/node"
       },
       {
         "src": "client/dist/**",
         "use": "@vercel/static"
       }
     ],
     "routes": [
       {
         "src": "/api/(.*)",
         "dest": "/server/index.ts"
       },
       {
         "src": "/(.*)",
         "dest": "/client/dist/$1"
       }
     ]
   }
   ```

3. **Deploy**:
   ```bash
   vercel --prod
   ```

4. **Set Environment Variables**:
   ```bash
   vercel env add DATABASE_URL
   vercel env add NODE_ENV
   vercel env add SESSION_SECRET
   ```

### 4. Netlify + Serverless Functions

**Free Tier**: Great for static sites + serverless functions

#### Setup Steps:

1. **Build for Static Hosting**:
   ```bash
   npm run build
   ```

2. **Configure Netlify**:
   Create `netlify.toml`:
   ```toml
   [build]
     publish = "dist/public"
     command = "npm run build"

   [build.environment]
     NODE_VERSION = "20"

   [[redirects]]
     from = "/api/*"
     to = "/.netlify/functions/:splat"
     status = 200

   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   ```

3. **Convert API to Netlify Functions**:
   - Move API routes to `netlify/functions/`
   - Each route becomes a separate function

4. **Deploy**:
   - Connect GitHub repo to Netlify
   - Set environment variables in Netlify dashboard

### 5. DigitalOcean App Platform

**Free Tier**: $5/month for basic apps

#### Setup Steps:

1. **Sign up** at [DigitalOcean](https://digitalocean.com)
2. **Create App**:
   - Source: GitHub repository
   - Auto-detect Node.js
   - Build command: `npm run build`
   - Run command: `npm start`

3. **Add Database Component**:
   - Add PostgreSQL database
   - Use the connection string

4. **Set Environment Variables**

5. **Deploy**

### 6. Heroku (Limited Free Tier)

⚠️ **Note**: Heroku removed free tier in late 2022. Now starts at $5/month.

#### Setup Steps:

1. **Install Heroku CLI**
2. **Create Heroku app**:
   ```bash
   heroku create travllr-app
   ```

3. **Add PostgreSQL**:
   ```bash
   heroku addons:create heroku-postgresql:mini
   ```

4. **Set Environment Variables**:
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set SESSION_SECRET=your-secret
   ```

5. **Deploy**:
   ```bash
   git push heroku main
   ```

## 🔧 Post-Deployment Setup

### 1. Run Database Migrations

After deployment, run migrations:

```bash
# If using Drizzle with your deployed database
npm run db:migrate
```

### 2. Seed Database (Optional)

Populate with initial data:

```bash
npm run db:seed
```

### 3. Set up Custom Domain

Most platforms support custom domains:

1. **Add domain** in platform dashboard
2. **Update DNS records**:
   - Add CNAME record pointing to platform URL
   - Or A record for root domain

3. **Enable SSL** (usually automatic)

### 4. Monitor Application

Set up monitoring:

- **Uptime monitoring**: UptimeRobot, Pingdom
- **Error tracking**: Sentry, LogRocket
- **Analytics**: Google Analytics, Mixpanel

## 🚨 Troubleshooting

### Common Issues:

1. **Build Failures**:
   - Check Node.js version (use Node 20)
   - Verify all dependencies in package.json
   - Check build logs for errors

2. **Database Connection Issues**:
   - Verify DATABASE_URL format
   - Check firewall settings
   - Ensure database is accessible from deployment platform

3. **Environment Variables**:
   - Double-check all required variables are set
   - Verify no typos in variable names
   - Check if platform requires restart after env var changes

4. **Port Issues**:
   - Use `process.env.PORT || 5000`
   - Don't hardcode port numbers

## 💡 Best Practices

1. **Use Environment Variables** for all configuration
2. **Enable Health Checks** for monitoring
3. **Set up Logging** for debugging
4. **Use CDN** for static assets
5. **Enable GZIP Compression** for better performance
6. **Set up SSL/HTTPS** for security
7. **Regular Backups** of database
8. **Monitor Performance** and uptime

## 🔄 CI/CD Pipeline

The included GitHub Actions workflow automatically:

1. **Tests** code on every PR
2. **Builds** Docker image on main branch
3. **Deploys** to connected platforms
4. **Notifies** on deployment status

### Setting up Secrets:

Add these to GitHub repository secrets:

```
DOCKERHUB_USERNAME=your-docker-username
DOCKERHUB_TOKEN=your-docker-token
RAILWAY_TOKEN=your-railway-token (optional)
RENDER_API_KEY=your-render-key (optional)
```

## 📞 Support

If you encounter issues:

1. Check platform-specific documentation
2. Review deployment logs
3. Verify environment variables
4. Test locally with production environment
5. Check GitHub issues for similar problems

## 🎯 Recommended Stack

For beginners: **Railway** + **Neon PostgreSQL**
- Easy setup
- Good free tier
- Automatic deployments
- Built-in PostgreSQL option

For advanced users: **Custom VPS** + **Docker**
- Full control
- Cost-effective for high traffic
- Scalable infrastructure

---

Happy deploying! 🚀
