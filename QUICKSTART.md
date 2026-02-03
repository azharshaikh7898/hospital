# Quick Start Guide

## Running Locally (Development)

```bash
npm run dev
```

Visit: http://localhost:3000

## Building for Production

```bash
npm run build
npm start
```

## Project Overview

Your Medicare Hospital website includes:

### 📄 Pages
- **Home** (`/`) - Landing page with hospital overview
- **Services** (`/services`) - List of medical services
- **Doctors** (`/doctors`) - Doctor directory
- **Appointments** (`/appointments`) - Online booking form
- **Contact** (`/contact`) - Contact information & inquiry form

### 🎨 Features
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Modern Tailwind CSS design
- ✅ TypeScript support
- ✅ SEO optimized
- ✅ Fast performance
- ✅ Ready for deployment

### 📁 File Structure
```
app/
├── layout.tsx          # Main layout wrapper
├── page.tsx            # Home page
├── globals.css         # Global styles
├── services/page.tsx   # Services page
├── doctors/page.tsx    # Doctors page
├── appointments/page.tsx  # Appointments page
└── contact/page.tsx    # Contact page

components/
├── Navbar.tsx         # Navigation
└── Footer.tsx         # Footer

public/               # Static files (images, icons)
```

## Customization

### Update Hospital Info
1. Edit `components/Footer.tsx` - Add your hospital details
2. Edit `app/contact/page.tsx` - Update address, phone, email
3. Edit `app/doctors/page.tsx` - Add real doctors
4. Edit `app/services/page.tsx` - Add your specific services

### Change Colors
Edit `tailwind.config.js`:
```js
colors: {
  primary: "#0066cc",    // Change to your brand color
  secondary: "#00cc66",
}
```

### Add Your Logo
Place logo in `public/` folder and update `components/Navbar.tsx`:
```tsx
<Image src="/logo.png" alt="Logo" width={40} height={40} />
```

## Deploy in 60 Seconds

### To Vercel (Easiest)
1. Push to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Click "Deploy"

Done! Your site is live! 🎉

### To Other Platforms
See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed guides.

## Available Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Check code quality
```

## Need Help?

### Common Issues

**Q: Port 3000 is already in use**
```bash
lsof -ti:3000 | xargs kill -9
```

**Q: Dependencies not installing**
```bash
npm install --legacy-peer-deps
```

**Q: Build failing**
```bash
rm -rf .next node_modules
npm install
npm run build
```

## Performance Tips

- Images are auto-optimized by Next.js
- Code is automatically split per route
- Static pages are pre-rendered
- Compression enabled by default

## SEO

- Metadata configured in `app/layout.tsx`
- Open Graph tags ready
- Sitemap auto-generated
- Mobile-friendly responsive design

## Next Steps

1. ✅ Customize hospital information
2. ✅ Add your logo and images
3. ✅ Configure contact forms to send emails
4. ✅ Add Google Analytics
5. ✅ Deploy to your chosen platform
6. ✅ Setup custom domain
7. ✅ Monitor performance

## Support Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Documentation](https://react.dev)

---

**Your website is ready to go! 🚀**

For deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)
