# Solution AI - Omnichannel AI Platform Website

A production-ready, visually stunning website for Solution AI - an omnichannel AI customer service platform with unified memory.

## 🎨 Design Features

- **Gradient Mesh / Glassmorphism Aesthetic**: Modern, premium feel with translucent cards and vibrant gradients
- **3D Brain Visualization**: Animated central "brain" with 7 orbiting channel nodes representing the omnichannel capabilities
- **Smooth Animations**: Framer Motion powered scroll reveals, hover effects, and page transitions
- **Responsive Design**: Fully responsive across all devices with full animation support
- **Dark Theme**: Deep purple/indigo background with cyan, magenta, and gold accents

## 📄 Pages

1. **Home** (`/`): Hero section with brain visualization, stats, and CTAs
2. **How It Works** (`/how-it-works`): 6-step process flow explaining the AI architecture
3. **Use Cases** (`/use-cases`): Industry examples with medical clinic as featured use case
4. **Pricing** (`/pricing`): 3-tier pricing with Growth plan highlighted
5. **Early Access** (`/early-access`): Waitlist form with particle background

## 🚀 Tech Stack

- **Next.js 14+**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling with custom design system
- **Framer Motion**: Smooth animations and transitions
- **Lucide React**: Modern icon library

## 📦 Project Structure

```
solution-ai/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── hero/
│   │   │   │   ├── BrainVisualization.tsx
│   │   │   │   └── HeroSection.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Navigation.tsx
│   │   ├── early-access/
│   │   │   └── page.tsx
│   │   ├── how-it-works/
│   │   │   └── page.tsx
│   │   ├── pricing/
│   │   │   └── page.tsx
│   │   ├── use-cases/
│   │   │   └── page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
├── dist/
├── next.config.ts
├── package.json
└── README.md
```

## 🛠️ Installation & Development

```bash
# Navigate to project directory
cd solution-ai

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# The build output will be in the `dist` folder
```

## 🌐 Deployment

The project is configured for static export. Simply deploy the `dist` folder to:

- **Vercel**: Connect your GitHub repo
- **Netlify**: Drag and drop the `dist` folder
- **GitHub Pages**: Enable Pages and point to `dist` folder
- **Any static host**: Upload contents of `dist` folder

## 🎨 Design System

### Colors
- **Primary**: Deep Purple (#1a0b2e, #2d1b69)
- **Accents**: Cyan (#00d4ff), Magenta (#ff006e), Gold (#ffd700), Emerald (#10b981)
- **Glass**: White/10% opacity with blur effects

### Typography
- **Body**: Inter (300, 400, 500, 600, 700)
- **Display**: Space Grotesk (300, 400, 500, 600, 700)

### Animations
- **Easing**: cubic-bezier(0.4, 0, 0.2, 1)
- **Float**: 6s infinite ease-in-out
- **Pulse Glow**: 2s infinite ease-in-out
- **Gradient Shift**: 8s infinite ease

## 🔧 Customization

### Change Colors
Edit CSS variables in `src/app/globals.css`:
```css
:root {
  --accent-cyan: #your-color;
  --accent-magenta: #your-color;
}
```

### Add New Pages
Create new folders in `src/app/` with `page.tsx` files following the existing pattern.

### Update Content
Modify text content in respective page components under `src/app/[page-name]/page.tsx`.

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

All animations work on mobile with appropriate fallbacks.

## ✨ Key Features

- **Animated Brain Visualization**: 7 orbiting channel nodes with pulsing connections
- **Glassmorphism Cards**: Translucent, blurred backgrounds throughout
- **Scroll-triggered Animations**: Elements fade/slide in as user scrolls
- **Particle Network**: Floating dots and connecting lines in Early Access page
- **Interactive Pricing**: FAQ accordion with smooth animations
- **Form Validation**: Early access form with loading states and success animation

## 🔒 SEO & Performance

- Meta tags configured in `layout.tsx`
- Static HTML export for fast loading
- Optimized animations with `will-change` CSS property
- Semantic HTML structure
- Reduced motion support for accessibility

## 📝 License

This is a custom-built website for Solution AI. All rights reserved.

## 🤝 Support

For questions or issues, please contact the development team.

---

**Built with ❤️ for Solution AI**
