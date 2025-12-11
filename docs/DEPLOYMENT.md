# Deployment Guide

## Deployment Overview

This guide covers deploying the GroceryCart app to production on various platforms.

## Backend Deployment

### Option 1: Deploy to Heroku (Recommended)

#### Prerequisites
- Heroku Account (free tier available)
- Heroku CLI installed

#### Steps

1. **Install Heroku CLI**
```bash
# Windows
choco install heroku-cli

# Or download from https://devcenter.heroku.com/articles/heroku-cli
```

2. **Login to Heroku**
```bash
heroku login
```

3. **Prepare Backend**
```bash
cd backend

# Update package.json start script if needed
# Should be: "start": "node server.js"

# Create Procfile
echo "web: node server.js" > Procfile
```

4. **Initialize Git (if not already done)**
```bash
git init
git add .
git commit -m "Initial commit"
```

5. **Create and Deploy**
```bash
# Create Heroku app
heroku create grocery-app-api

# Set environment variables
heroku config:set NODE_ENV=production

# Deploy
git push heroku main
```

6. **Verify Deployment**
```bash
# Check logs
heroku logs --tail

# Test API
curl https://grocery-app-api.herokuapp.com/api/products
```

### Option 2: Deploy to AWS

#### Using EC2

1. Create EC2 instance (Ubuntu)
2. SSH into instance
3. Install Node.js
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

4. Clone repository and setup
```bash
git clone <your-repo>
cd grocery-app/backend
npm install
npm start
```

5. Use PM2 for process management
```bash
npm install -g pm2
pm2 start server.js
pm2 startup
pm2 save
```

### Option 3: Deploy to DigitalOcean

1. Create Droplet (Ubuntu 20.04)
2. SSH and install Node.js (same as AWS)
3. Setup and run application
4. Use Nginx as reverse proxy
5. Enable SSL with Let's Encrypt

## Frontend Deployment

### Option 1: Deploy to Vercel (Recommended)

#### Prerequisites
- Vercel Account
- Vercel CLI (optional)

#### Steps

1. **Build Frontend**
```bash
cd frontend
npm run build
```

2. **Push to GitHub**
```bash
git push origin main
```

3. **Connect to Vercel**
- Go to [vercel.com](https://vercel.com)
- Click "New Project"
- Select your GitHub repository
- Select "frontend" directory
- Add environment variable: `REACT_APP_API_URL=https://grocery-app-api.herokuapp.com`
- Deploy

4. **Update API URL**
Edit `frontend/src/App.js`:
```javascript
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

// Use API_URL in fetch calls
fetch(`${API_URL}/api/products`)
```

### Option 2: Deploy to Netlify

1. **Build Frontend**
```bash
cd frontend
npm run build
```

2. **Create `netlify.toml`**
```toml
[build]
  command = "npm run build"
  publish = "build"

[[redirects]]
  from = "/api/*"
  to = "https://grocery-app-api.herokuapp.com/api/:splat"
  status = 200
```

3. **Deploy**
- Go to [netlify.com](https://netlify.com)
- Drag and drop `build` folder, or
- Connect GitHub repository for automatic deployments

### Option 3: Deploy to GitHub Pages

```bash
cd frontend

# Update package.json
# "homepage": "https://yourusername.github.io/grocery-app"

npm run build

# Deploy
npm install gh-pages --save-dev
npm run deploy
```

## Database Considerations

Current implementation uses in-memory storage. For production:

### MongoDB Setup

1. **Create Atlas Account** (free cluster)
```bash
npm install mongoose
```

2. **Update Backend**
```javascript
const mongoose = require('mongoose');

mongoose.connect(process.env.MONGODB_URI);

const Product = mongoose.model('Product', {
  name: String,
  price: Number,
  category: String,
  stock: Number
});
```

### PostgreSQL Setup

```bash
npm install pg
```

## SSL/HTTPS Setup

### Let's Encrypt (Free)

```bash
# Using Certbot
sudo apt-get install certbot python3-certbot-nginx

# Generate certificate
sudo certbot certonly --standalone -d yourdomain.com

# Auto-renew
sudo systemctl enable certbot.timer
```

## Environment Variables for Production

### Backend (.env)
```
PORT=5000
NODE_ENV=production
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/groceryapp
DATABASE_URL=postgresql://user:pass@host/dbname
CORS_ORIGIN=https://groceryapp.com
```

### Frontend (Environment Variable)
```
REACT_APP_API_URL=https://api.groceryapp.com
```

## Performance Optimization

### Frontend
```bash
# Enable compression
npm install compression

# Code splitting
# Already supported by React with lazy loading
```

### Backend
```bash
# Add caching
npm install redis

# Add rate limiting
npm install express-rate-limit
```

## Monitoring & Logging

### Heroku
```bash
# View logs
heroku logs --tail

# Application Insights
heroku addons:create newrelic:wayne
```

### Application Monitoring

```bash
# Install monitoring
npm install helmet
npm install morgan  # Logging middleware
```

## CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy Backend
        run: |
          git push heroku main
      
      - name: Deploy Frontend
        run: |
          npm run build
          npm run deploy
```

## Domain Setup

1. **Register Domain**
   - GoDaddy, Namecheap, Route53, etc.

2. **Point DNS**
   - Frontend: Point to Vercel/Netlify nameservers
   - Backend: Point A record to Heroku IP

3. **Email Configuration** (Optional)
   - Setup email service (SendGrid, Mailgun)

## Backup Strategy

```bash
# Backup MongoDB
mongodump --uri="mongodb+srv://..."

# Backup PostgreSQL
pg_dump dbname > backup.sql

# Schedule daily backups
0 2 * * * /backup-script.sh
```

## Security Checklist

- [ ] Enable HTTPS/SSL
- [ ] Set strong environment variables
- [ ] Enable CORS properly
- [ ] Add rate limiting
- [ ] Add input validation
- [ ] Add authentication
- [ ] Enable security headers (Helmet.js)
- [ ] Keep dependencies updated
- [ ] Enable logging and monitoring
- [ ] Regular security audits

## Rollback Procedure

### Heroku
```bash
heroku releases
heroku rollback v5
```

### Vercel/Netlify
- Dashboard → Deployments → Redeploy previous version

## Performance Metrics to Monitor

- Response time
- Error rate
- Database query time
- Server CPU/Memory usage
- API rate limits

## Troubleshooting Deployment

### Heroku Build Fails
```bash
# Clear build cache
heroku builds:cache:purge

# Rebuild
git push heroku main --force
```

### API Connection Issues
- Check CORS settings
- Verify environment variables
- Check firewall/security groups

### SSL Certificate Errors
```bash
# Verify certificate
openssl s_client -connect domain.com:443

# Renew certificate
sudo certbot renew
```

## Cost Estimation

- **Heroku:** Free tier or $7+/month
- **Vercel:** Free tier or $20+/month  
- **AWS:** Variable (EC2 $5+/month)
- **Database:** Free tier or $10+/month
- **Domain:** $10-15/year

## Support & Additional Resources

- Heroku Docs: https://devcenter.heroku.com
- Vercel Docs: https://vercel.com/docs
- Netlify Docs: https://docs.netlify.com
- AWS Docs: https://docs.aws.amazon.com
