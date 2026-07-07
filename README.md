# Raghunath Furniture House

A premium furniture showroom website built with React, Vite, TypeScript, and Tailwind CSS.

![Raghunath Furniture House](https://images.pexels.com/photos/6758237/pexels-photo-6758237.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=800)

## ✨ Features

- 🎨 **Premium Dark Theme** - Elegant matte black, walnut brown, and gold accents
- 🌟 **Smooth Animations** - Framer Motion powered animations throughout
- 📱 **Fully Responsive** - Perfect on desktop, tablet, and mobile
- 🛋️ **32 Sample Products** - Across 8 furniture categories
- 🖼️ **Interactive Gallery** - Masonry grid with lightbox
- 💬 **Testimonials Carousel** - Auto-sliding customer reviews
- 🗺️ **Google Maps Integration** - Embedded location map
- ⬆️ **Floating Actions** - Back-to-top and quick contact buttons
- 📊 **Animated Counters** - Statistics with smooth counting
- 🪟 **Glassmorphism Design** - Modern frosted glass effects

## 🛠️ Tech Stack

- **React 19** - UI Library
- **Vite** - Build Tool
- **TypeScript** - Type Safety
- **Tailwind CSS 4** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **React Icons** - Additional Icons

## 🚀 Quick Start

### Prerequisites

Make sure you have the following installed:
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [Git](https://git-scm.com/)
- A code editor like [VS Code](https://code.visualstudio.com/)

### Installation

1. **Clone the repository** (or download the files)
   ```bash
   git clone https://github.com/YOUR_USERNAME/raghunath-furniture-house.git
   cd raghunath-furniture-house
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   
   Visit [http://localhost:5173](http://localhost:5173)

### Build for Production

```bash
npm run build
```

The production files will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
raghunath-furniture-house/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── Navbar.tsx
│   │   ├── ScrollProgress.tsx
│   │   ├── LoadingScreen.tsx
│   │   ├── AnimatedSection.tsx
│   │   ├── AnimatedCounter.tsx
│   │   ├── ProductCard.tsx
│   │   └── FloatingButtons.tsx
│   ├── sections/           # Page sections
│   │   ├── HeroSection.tsx
│   │   ├── CategoryBar.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ProductsSection.tsx
│   │   ├── GallerySection.tsx
│   │   ├── WhyChooseUs.tsx
│   │   ├── TestimonialsSection.tsx
│   │   ├── ContactSection.tsx
│   │   └── Footer.tsx
│   ├── data/
│   │   └── products.ts     # Product data & content
│   ├── App.tsx             # Main app component
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles & Tailwind
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── .gitignore
└── README.md
```

## 🎨 Customization

### Update Business Information

Edit `src/data/products.ts` to update:
- Products and categories
- Testimonials
- Features

Edit `src/sections/ContactSection.tsx` to update:
- Phone number
- Email address
- Instagram handle
- Address
- Map coordinates

Edit `src/sections/Footer.tsx` to update footer contact details.

### Change Colors

Edit the theme in `src/index.css`:

```css
@theme {
  --color-brand-dark: #1a1a1a;
  --color-brand-brown: #5c3d2e;
  --color-brand-walnut: #6b4226;
  --color-brand-beige: #d4a76a;
  --color-brand-cream: #f5f0e8;
  --color-brand-gold: #c9a96e;
  --color-brand-charcoal: #2d2d2d;
}
```

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Credits

- Images from [Pexels](https://www.pexels.com/)
- Icons from [Lucide](https://lucide.dev/) and [React Icons](https://react-icons.github.io/react-icons/)
- Fonts from [Google Fonts](https://fonts.google.com/)

---

Made with ❤️ for **Raghunath Furniture House**
