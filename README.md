# UI/UX Developer Test

A responsive landing page implementation based on the provided Figma design, focusing on smooth interactions, responsive layouts, and modern frontend development practices.

## Live Demo

 https://ui-developer-test.vercel.app/

## GitHub Repository

 https://github.com/jayalakshmigithub/ui-developer-test

---

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- GSAP (ScrollTrigger)

---

## Setup Instructions

### Clone the repository

```bash
git clone https://github.com/jayalakshmigithub/ui-developer-test.git
```

### Navigate into the project

```bash
cd ui-developer-test
```

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

---

## Motion & Interaction Approach

The animations were implemented by combining Framer Motion and GSAP based on the Figma prototype.

### Hero Section

- Scroll-based entrance animation
- Text fades and translates upward
- Device mockup animates into position
- Floating cards animate independently

### Orbit Section

- Hover interaction with staggered text reveal
- Word-by-word animation using Framer Motion variants

### Platform Preview

- Scroll-driven stacking card animation
- Implemented using GSAP ScrollTrigger
- Responsive behavior across screen sizes

### Navigation

- Sticky navigation bar
- Active section highlighting (Scroll Spy)
- Responsive mobile navigation with hamburger menu
- Smooth scrolling between sections

### Footer

- Background video with lazy loading
- Fallback image for reduced-motion users
- Responsive layout

---

## Tech Choices

### React + TypeScript

Chosen for component-based architecture, maintainability, and type safety.

### Tailwind CSS

Used for rapid UI development and responsive styling.

### Framer Motion

Used for declarative UI animations such as hover effects and hero transitions.

### GSAP + ScrollTrigger

Used for more complex scroll-based animations, particularly the platform preview card stacking effect.

---

# Notes on Figma Motion Interpretation

The Figma prototype contains polished motion interactions that cannot always be replicated exactly without access to the original animation specifications.

For this implementation:

- The overall motion flow, timing, and interaction patterns were closely followed.
- Some animation timings may vary slightly from the Figma prototype due to the absence of exact motion specifications, while preserving the intended interaction and overall user experience.
- The stacking card animation was implemented using GSAP ScrollTrigger to achieve a similar user experience while keeping the implementation responsive and maintainable.


---

# Known Limitations

- Certain micro-interactions from the Figma prototype were approximated where exact animation parameters were unavailable.
- Minor differences in animation timing or easing may exist compared to the original prototype.
- The focus was on delivering a smooth, responsive, and production-ready implementation rather than an exact frame-by-frame recreation.

---

## Project Highlights

- Responsive across desktop, tablet, and mobile
- Sticky navigation with active section tracking
- Scroll-triggered animations
- Interactive hover effects
- Lazy-loaded footer video
- Optimized asset loading
- Clean and modular component structure

---

## Folder Structure

```
src/
├── components/
├── assets/
├── styles/
└── App.tsx

public/
└── assets/
```

---

## Author

Jayalakshmi TS