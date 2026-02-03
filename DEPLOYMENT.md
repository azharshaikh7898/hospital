# Deployment Guide for Medicare Hospital Website

## Quick Start - Deploy to Vercel (5 minutes)

### Option 1: Using Vercel Dashboard (Easiest)

1. **Push code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Hospital website"
   git branch -M main
   git remote add origin https://github.com/yourusername/clinic-hospital
   git push -u origin main
   ```

2. **Visit Vercel Dashboard**
   - Go to [https://vercel.com](https://vercel.com)
   - Click "New Project"
   - Select your repository
   - Click "Import"
   - Click "Deploy"

3. **Done!** Your site is live at `https://your-project.vercel.app`

### Option 2: Using Vercel CLI

```bash
npm install -g vercel
vercel login
vercel
```

---

## AWS Deployment

### Using AWS Amplify (Recommended for AWS users)

1. **Install Amplify CLI**
   ```bash
   npm install -g @aws-amplify/cli
   ```

2. **Initialize Amplify**
   ```bash
   amplify init
   ```

3. **Add hosting**
   ```bash
   amplify add hosting
   # Select "Hosting with Amplify Console"
   # Select "Manual deployment"
   ```

4. **Deploy**
   ```bash
   amplify publish
   ```

### Using AWS EC2

1. **Launch EC2 instance** (Ubuntu 20.04)

2. **SSH into instance**
   ```bash
   ssh -i your-key.pem ubuntu@your-instance-ip
   ```

3. **Install Node.js**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt install -y nodejs
   ```

4. **Clone your repository**
   ```bash
   git clone your-repo-url
   cd clinic-hospital
   npm install
   npm run build
   ```

5. **Start production server**
   ```bash
   npm start
   ```

6. **Setup PM2 for process management**
   ```bash
   npm install -g pm2
   pm2 start "npm start" --name hospital-website
   pm2 startup
   pm2 save
   ```

7. **Setup Nginx as reverse proxy**
   ```bash
   sudo apt install nginx
   ```

   Create `/etc/nginx/sites-available/hospital`:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
       }
   }
   ```

   Enable it:
   ```bash
   sudo ln -s /etc/nginx/sites-available/hospital /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

8. **Add SSL with Let's Encrypt**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

---

## Google Cloud Run Deployment

1. **Setup Google Cloud Project**
   ```bash
   gcloud init
   gcloud auth login
   gcloud config set project YOUR_PROJECT_ID
   ```

2. **Build Docker image**
   ```bash
   gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/hospital-website
   ```

3. **Deploy to Cloud Run**
   ```bash
   gcloud run deploy hospital-website \
     --image gcr.io/YOUR_PROJECT_ID/hospital-website \
     --platform managed \
     --region us-central1 \
     --allow-unauthenticated
   ```

---

## Azure Deployment

1. **Install Azure CLI**
   ```bash
   curl -sL https://aka.ms/InstallAzureCLIDeb | sudo bash
   ```

2. **Login**
   ```bash
   az login
   ```

3. **Create App Service**
   ```bash
   az group create --name hospital-rg --location eastus
   az appservice plan create --name hospital-plan --resource-group hospital-rg --sku B1 --is-linux
   az webapp create --resource-group hospital-rg --plan hospital-plan --name hospital-clinic --runtime "NODE|18-lts"
   ```

4. **Deploy**
   ```bash
   az webapp up --name hospital-clinic --resource-group hospital-rg
   ```

---

## Docker & Kubernetes Deployment

### Build Docker Image

```bash
docker build -t hospital-clinic:latest .
docker run -p 3000:3000 hospital-clinic:latest
```

### Push to Docker Hub

```bash
docker login
docker tag hospital-clinic:latest yourusername/hospital-clinic:latest
docker push yourusername/hospital-clinic:latest
```

### Deploy to Kubernetes

```bash
kubectl create deployment hospital --image=yourusername/hospital-clinic:latest
kubectl expose deployment hospital --type=LoadBalancer --port=80 --target-port=3000
```

---

## Environment Variables

Create `.env.production` for sensitive data:

```env
NEXT_PUBLIC_API_URL=https://api.yourhospital.com
NEXT_PUBLIC_PHONE=+1-555-123-4567
NEXT_PUBLIC_EMAIL=info@yourhospital.com
DATABASE_URL=your_database_connection_string
```

---

## Post-Deployment Checklist

- [ ] Test all pages load correctly
- [ ] Test responsive design on mobile
- [ ] Test forms work properly
- [ ] Add Google Analytics
- [ ] Setup email for contact forms
- [ ] Configure custom domain
- [ ] Setup SSL/HTTPS
- [ ] Enable monitoring and logging
- [ ] Configure backup strategy
- [ ] Setup CI/CD pipeline
- [ ] Add hospital logo and images
- [ ] Update hospital information
- [ ] Test on different browsers
- [ ] Optimize for SEO

---

## Monitoring & Maintenance

### Setup Error Monitoring
```bash
npm install @sentry/nextjs
```

### Setup Analytics
Add to `app/layout.tsx`:
```tsx
import { Analytics } from "@vercel/analytics/react";
```

### Regular Updates
```bash
npm outdated  # Check for updates
npm update    # Update packages
npm audit     # Check for vulnerabilities
```

---

## Cost Estimates (Monthly)

| Platform | Starter Tier | Price |
|----------|--------------|-------|
| Vercel | Free | $0 |
| AWS Amplify | Free tier included | $0-$20 |
| Google Cloud Run | 2M free requests/month | $0-$15 |
| Azure | Free tier included | $0-$15 |
| AWS EC2 | t2.micro | ~$10-20 |
| Heroku | Hobby | ~$10 |

**Recommendation:** Start with Vercel Free tier, no credit card needed!

---

## Support & Troubleshooting

### Port already in use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
```

### Build fails
```bash
rm -rf .next node_modules
npm install
npm run build
```

### Deployment issues
- Check logs: `vercel logs`
- Check environment variables
- Ensure all dependencies are in package.json
- Test build locally: `npm run build && npm start`

---

For more help, visit:
- [Next.js Deployment](https://nextjs.org/docs/deployment/vercel)
- [Vercel Documentation](https://vercel.com/docs)
- [AWS Documentation](https://aws.amazon.com/documentation/)
