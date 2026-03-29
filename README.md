# 3D Portfolio - Aryan

A modern, interactive 3D developer portfolio built with React, Three.js, and Tailwind CSS. This project showcases software engineering skills through immersive 3D experiences and a sleek, dark-themed UI.

## 🚀 Live Demo
*(Insert your live URL here if available)*

## 🛠️ Tech Stack

### Frontend Core
- **React 19**: The latest version of React for building high-performance user interfaces.
- **Vite 7**: A lightning-fast build tool and development server.

### 3D & Graphics
- **Three.js**: The underlying engine for 3D rendering.
- **React Three Fiber (R3F)**: React-friendly bridge for Three.js.
- **React Three Drei**: A helper library for common R3F components (loaders, controls, float, etc.).
- **Cobe**: A lightweight, interactive 3D globe component.

### Styling & Animations
- **Tailwind CSS 4**: A utility-first CSS framework for rapid UI development.
- **Motion (Framer Motion)**: For smooth page transitions and interactive UI elements.
- **Maath**: Mathematical helpers for 3D calculations and smooth damping (easing).

### Other Tools
- **EmailJS**: For handling contact form submissions directly from the frontend.
- **React Responsive**: For managing complex media queries within components.
- **Tailwind Merge**: Utility for merging Tailwind classes without conflicts.

## ✨ Key Features

- **Interactive 3D Hero Section**: Features a 3D "System" model that tilts and moves in response to mouse hover.
- **Project Showcase**: Detailed view of projects with descriptions, sub-descriptions, and interactive tech stack icons with tooltips.
- **3D Interactive Globe**: A visual representation of global reach or connectivity.
- **Experience Timeline**: A structured view of professional or educational history.
- **Contact Form**: Functional contact form powered by EmailJS.
- **Responsive Design**: Optimized for mobile, tablet, and desktop viewing.
- **Dark UI Design**: A sleek, modern black-themed background for a professional developer look.

## 📁 Project Structure

```text
├── public/
│   ├── assets/             # Icons, images, and logos
│   ├── models/             # 3D GLTF/GLB models
│   └── vite.svg            # Site favicon
├── src/
│   ├── components/         # Reusable UI & 3D components (System, Loader, Globe, etc.)
│   ├── Sections/           # Major layout sections (Hero, About, Projects, Contact, etc.)
│   ├── constants/          # Static data (Project info, experiences, etc.)
│   ├── App.jsx             # Main application entry
│   ├── index.css           # Global styles and Tailwind imports
│   └── main.jsx            # React root mounting
├── package.json            # Dependency list and scripts
└── vite.config.js          # Vite configuration
```

## ⚙️ Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd "MERN Project 1 - 3D Portfolio copy"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up Environment Variables:**
   Create a `.env` file in the root directory for EmailJS (if applicable):
   ```env
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Build for production:**
   ```bash
   npm run build
   ```

## 📦 All Dependencies

### Production
- `@emailjs/browser`
- `@react-three/drei`
- `@react-three/fiber`
- `@tailwindcss/vite`
- `cobe`
- `maath`
- `motion`
- `react`
- `react-dom`
- `react-responsive`
- `tailwind-merge`
- `tailwindcss`
- `three`

### Development
- `vite`
- `eslint`
- `@vitejs/plugin-react`
- `eslint-plugin-react-hooks`
- `eslint-plugin-react-refresh`

## 📄 License
This project is for personal use and showcase purposes.

---
Built with ❤️ by Aryan.
