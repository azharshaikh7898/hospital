# Medicare Hospital & Clinic Website

A modern, responsive healthcare website built with Next.js, TypeScript, and Tailwind CSS.

## Features

✅ **Responsive Design** - Works perfectly on mobile, tablet, and desktop  
✅ **Home Page** - Attractive hero section with hospital overview  
✅ **Services Page** - Comprehensive list of medical services  
✅ **Doctors Directory** - Browse available medical professionals  
✅ **Appointment Booking** - Online appointment scheduling form  
✅ **Contact Page** - Contact information and inquiry form  
✅ **Modern UI** - Built with Tailwind CSS for a professional look  
✅ **SEO Optimized** - Next.js metadata for search engines  

## Tech Stack

- **Frontend Framework**: Next.js 16+ with TypeScript
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Package Manager**: npm

## Project Structure

```
clinics/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── globals.css        # Global styles
│   ├── services/          # Services page
│   ├── doctors/           # Doctors directory
│   ├── appointments/      # Appointment booking
│   └── contact/           # Contact page
├── components/            # React components
│   ├── Navbar.tsx        # Navigation bar
│   └── Footer.tsx        # Footer component
├── public/               # Static assets
├── package.json         # Dependencies
├── next.config.js       # Next.js configuration
├── tailwind.config.js   # Tailwind configuration
└── tsconfig.json        # TypeScript configuration
```

## Installation

1. **Clone or extract the project**
   ```bash
   cd /home/azhar/Clinics
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to [http://localhost:3000](http://localhost:3000)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Pages

| Page | Path | Description |
|------|------|-------------|
| Home | `/` | Landing page with hospital overview |
| Services | `/services` | List of all medical services |
| Doctors | `/doctors` | Directory of available doctors |
| Appointments | `/appointments` | Online booking form |
| Contact | `/contact` | Contact information and message form |

## Customization

### Update Hospital Information
Edit the footer and contact pages to add your hospital's actual:
- Name and logo
- Address
- Phone numbers
- Email
- Doctors list
- Services

### Modify Colors
Edit `tailwind.config.js` to change the color scheme:
```js
colors: {
  primary: "#0066cc",    // Change blue
  secondary: "#00cc66",  // Change green
}
```

### Add More Pages
Create new folders in the `app/` directory following Next.js conventions.

## Deployment

### Deploy to Vercel (Recommended - Free)

1. Push code to GitHub
2. Visit [https://vercel.com](https://vercel.com)
3. Import repository
4. Click "Deploy"

### Deploy to Other Platforms

**AWS Amplify:**
```bash
npm install -g @aws-amplify/cli
amplify init
amplify publish
```

**Netlify:**
```bash
npm install -g netlify-cli
netlify deploy --prod
```

**Docker (Any Cloud):**
```bash
docker build -t hospital-website .
docker run -p 3000:3000 hospital-website
```

## Environment Variables

Create a `.env.local` file for sensitive data:
```
NEXT_PUBLIC_API_URL=your_api_url
NEXT_PUBLIC_PHONE=your_phone
NEXT_PUBLIC_EMAIL=your_email
```

## Performance

- **Next.js Image Optimization** - Automatic image optimization
- **Code Splitting** - Automatic route-based code splitting
- **Fast Refresh** - Instant feedback during development
- **Static Generation** - Pre-rendered pages for better performance

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - Feel free to use this project for your hospital/clinic

## Support

For support, contact: support@yourhospital.com

## Future Enhancements

- [ ] Patient login system
- [ ] Medical records management
- [ ] Online payment integration
- [ ] Video consultation
- [ ] Lab report access
- [ ] Medicine delivery
- [ ] Insurance verification
- [ ] Mobile app

---

**Ready to go live?** Contact a hosting provider or deploy to Vercel in minutes! 🚀
