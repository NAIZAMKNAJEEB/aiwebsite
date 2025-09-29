# Aktionable.ai Enterprise AI Website

A modern, responsive Next.js 13 web application for showcasing enterprise AI solutions, built with Tailwind CSS and Swiper.js.

## Features
- Horizontal card carousel with advanced UI/UX (rounded cut-out corners, floating buttons, Swiper integration)
- Responsive design for all devices
- Blog, Features, Platform, Contact, and Status sections
- Custom icons and interactive buttons
- Clean, scalable codebase using Next.js best practices

## Libraries Used
- [Next.js 13](https://nextjs.org/) — React framework for production
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS framework
- [Swiper.js](https://swiperjs.com/) — Modern touch slider/carousel
- [Framer Motion](https://www.framer.com/motion/) — Animation and motion library for React
- [React Icons](https://react-icons.github.io/react-icons/) — Popular icon library for React
- [PostCSS](https://postcss.org/) — CSS processing
- [ESLint](https://eslint.org/) — Linting for code quality

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
npm install
```

### Running Locally
```bash
npm run dev
```
Visit [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure
```
public/images/         # Static images for carousel, blog, etc.
src/components/        # All React components (Carousel, Blog, Platform, etc.)
src/styles/globals.css # Custom global styles
```

## Customization
- Update images in `public/images/`
- Edit content in `src/components/`
- Adjust styles in `src/styles/globals.css`

## Approach
This project was built with a focus on modern UI/UX and enterprise scalability. I used Next.js 13 for its app directory and server-side rendering capabilities, Tailwind CSS for rapid and responsive styling, and Swiper.js for a smooth, touch-friendly carousel. Components are modular and reusable, with custom effects and advanced card layouts. Framer Motion was used for subtle animations, and React Icons for consistent iconography.

## Challenges & Solutions
- **Carousel UI/UX:** Achieving the rounded cut-out corners and floating buttons required a mix of Tailwind, custom CSS, and z-index management.
- **Responsive Design:** Ensured all components adapt to mobile, tablet, and desktop using Tailwind's responsive utilities and Swiper's breakpoints.
- **Layering & Effects:** Used absolute positioning, z-index, and clip-path for advanced card effects and button placement.
- **Clean Codebase:** Refactored components for clarity, removed unused code/comments, and followed Next.js conventions.

## Git Usage
- All commits use clear, descriptive messages (e.g., "feat: add responsive carousel navigation buttons").
- Repository structure is clean, with source code in `src/`, assets in `public/`, and configuration files at the root.
- `.gitignore` is set to ignore `node_modules` and other build artifacts.


## License
MIT
