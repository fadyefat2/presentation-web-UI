# Cinematic Interactive Portfolio

A high-end, immersive, and narrative-driven presentation design portfolio built with **Next.js**, **Framer Motion**, and **React 19**. This project transforms the traditional web experience into a cinematic film-like journey, focusing on executive communication design and strategic visual storytelling.

---

## 🚀 Vision & Philosophy
The core objective of this portfolio is to move away from static "web sections" and instead treat every interaction as a "scene transition." It is designed for high-stakes environments where first impressions and narrative flow are paramount.

- **Immersive Interaction**: The UI reacts to every move, creating a tangible, spatial feel.
- **Narrative Flow**: Scrolling is mapped to camera movements (Z-axis scaling, blurs, and depth shifts).
- **Luxury Aesthetic**: Utilizing dark-mode glassmorphism, glowing oklch color palettes, and precision typography.

---

## ✨ Key Features

### 1. Scene-Based Architecture
Unlike traditional scrolling, this project uses a custom `<Scene />` component. As you scroll, sections zoom in/out, blur, and fade, mimicking a cinematic camera lens moving through a 3D space.

### 2. Interactive Spatial UI
- **Interactive Cards**: Project cards feature real-time 3D tilt (rotateX/Y) based on mouse position, complete with dynamic light reflections.
- **Ambient Cursor**: A high-performance, lag-based volumetric light overlay that follows the user, adding atmospheric depth.
- **Magnetic Buttons**: Buttons that "attract" the cursor using spring physics for a premium tactile feel.

### 3. Progressive Scroll Motion
- **ScrollText**: Typography that dynamically evolves (scale/blur/fade) based on its position in the viewport.
- **Parallax Layers**: Background ambient glows and floating slides move at different speeds to create a multi-layered depth effect.

### 4. Cinematic Scrollbar
A custom-engineered, ultra-thin dark glass scrollbar with a violet-glow hover state, replacing the default browser UI to maintain the luxury aesthetic.

### 5. High-Fidelity Asset Pipeline
Integrated with a custom Node.js API route that serves high-fidelity, AI-generated cinematic presentation slides from the local filesystem, ensuring a realistic "real-project" feel throughout the site.

---

## 🛠 Tech Stack
- **Framework**: [Next.js 16+](https://nextjs.org/) (App Router)
- **Library**: [React 19](https://react.dev/)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [Vanilla CSS](https://developer.mozilla.org/en-US/docs/Web/CSS)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Performance**: GPU-accelerated transforms and opacity-based animations.

---

## 📁 Project Structure
- `/app`: Next.js App Router and API routes.
- `/components`: Modular UI components and layout sections.
- `/components/ui`: Core motion primitives (`Scene`, `Parallax`, `ScrollText`, `MagneticButton`).
- `/public`: Static assets and branding.

---

## 🔧 Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

---

## 🏆 Market Standard
This project is engineered to a **Senior/Agency level** standard, competing with world-class interactive studios. It prioritizes "Visual Alchemy" and "Systematic Visual Engineering" to provide a competitive advantage in executive communication.
