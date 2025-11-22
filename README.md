# Sayyed Adil - Barista Portfolio

A modern, interactive portfolio website showcasing Sayyed Adil's expertise as a professional barista. Built with React, Three.js, and cutting-edge web technologies to deliver an immersive 3D experience.

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=flat&logo=react)
![Vite](https://img.shields.io/badge/Vite-5.4.1-646CFF?style=flat&logo=vite)
![Three.js](https://img.shields.io/badge/Three.js-0.168.0-000000?style=flat&logo=three.js)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4.13-38B2AC?style=flat&logo=tailwind-css)

## Features

- **3D Interactive Elements** - Immersive 3D models and animations using Three.js
- **Multilingual Support** - Available in English, Arabic (العربية), and Hindi (हिन्दी)
- **Responsive Design** - Optimized for all devices (mobile, tablet, desktop)
- **Smooth Animations** - GSAP-powered animations for a polished user experience
- **Contact Form** - Integrated email functionality via EmailJS
- **Interactive Globe** - Visual representation of coffee origins worldwide

## Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI Framework |
| Vite | Build Tool & Dev Server |
| Three.js | 3D Graphics |
| @react-three/fiber | React renderer for Three.js |
| @react-three/drei | Useful helpers for react-three-fiber |
| GSAP | Animations |
| Tailwind CSS | Styling |
| EmailJS | Contact form functionality |
| react-globe.gl | Interactive 3D globe |

## Sections

1. **Hero** - Welcome section with 3D desk model and introduction
2. **About** - Personal information, skills, and global coffee knowledge
3. **Projects** - Coffee brewing expertise (hot & cold varieties)
4. **Clients** - Customer reviews and testimonials
5. **Experience** - Work history (McDonald's Barista since 2022)
6. **Contact** - Email contact form
7. **Footer** - Social links and navigation

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/qwe2qwee/adilProfile.git
cd adilProfile
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Project Structure

```
adilProfile/
├── public/
│   ├── assets/          # Images, icons, and SVGs
│   ├── models/          # 3D GLB/FBX models
│   └── textures/        # Video textures for projects
├── src/
│   ├── components/      # Reusable React components
│   │   ├── Button.jsx
│   │   ├── Developer.jsx
│   │   ├── HackerRoom.jsx
│   │   └── ...
│   ├── Sections/        # Page sections
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   ├── Clients.jsx
│   │   ├── Experience.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── constants/       # Static data and translations
│   ├── App.jsx          # Main application component
│   └── main.jsx         # Entry point
├── tailwind.config.js
├── vite.config.js
└── package.json
```

## 3D Models

The portfolio features several 3D models:
- Coffee desk setup
- Coffee cup and beans
- Animated developer character
- Interactive elements (React logo, rings, cube)

## Contact

**Sayyed Adil**
Email: syedaadil18792@gmail.com
Location: Saudi Arabia

---

Made with passion for coffee and code
