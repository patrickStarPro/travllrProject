#!/bin/bash

# Automated deployment setup script for Travllr
echo "🚀 Setting up Travllr for deployment..."

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "Initializing git repository..."
    git init
    git add .
    git commit -m "Initial commit: Travllr travel planning app"
fi

# Generate secure session secret
SESSION_SECRET=$(openssl rand -base64 32)

echo "✅ Generated secure session secret"

# Create deployment checklist
cat > DEPLOYMENT_CHECKLIST.md << 'EOF'
# 🚀 Travllr Deployment Checklist

## ✅ Automated Setup Complete
- [x] render.yaml configured
- [x] Package.json optimized for production
- [x] Environment files created
- [x] Docker configuration ready
- [x] CI/CD pipeline configured

## 📋 Manual Steps (5 minutes total)

### 1. Create Supabase Database (2 minutes)
1. Go to [supabase.com](https://supabase.com) → Sign up with GitHub
2. Create new project: `travllr-db`
3. Copy the connection string from Settings → Database
4. Replace `[YOUR-PASSWORD]` with your password

### 2. Deploy on Render (2 minutes)
1. Go to [render.com](https://render.com) → Sign up with GitHub
2. Click "New +" → "Web Service" → Connect this repository
3. Render auto-detects settings from render.yaml
4. Add environment variables:
   - `DATABASE_URL`: Your Supabase connection string
   - `SESSION_SECRET`: Use generated secret below

### 3. Push to GitHub (1 minute)
```bash
git add .
git commit -m "Add deployment configuration"
git push origin main
```

## 🔑 Generated Session Secret
```
SESSION_SECRET=GENERATED_SECRET_WILL_BE_HERE
```

## 🎯 That's it!
Your app will be live at: https://travllr.onrender.com

## 🔧 Optional Improvements
- [ ] Add custom domain in Render dashboard
- [ ] Set up monitoring with Sentry
- [ ] Configure email notifications for deployments
EOF

echo "✅ Created deployment checklist"

echo ""
echo "🎉 SETUP COMPLETE!"
echo ""
echo "📋 Next: Follow the 3 simple steps in DEPLOYMENT_CHECKLIST.md"
echo "⏱️  Total time needed: ~5 minutes"
echo ""
echo "Your session secret: $SESSION_SECRET"
echo ""
