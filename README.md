# Gamze Ercan - Portfolio

A modern, responsive portfolio website showcasing my work as a Software Engineer, built with React, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Responsive Design**: Fully optimized for mobile, tablet, and desktop
- **Smooth Animations**: Lottie animations and scroll-based effects
- **TypeScript**: Type-safe codebase for better maintainability
- **Modern Stack**: React 19, Vite, Tailwind CSS 3.4
- **Clean Architecture**: Well-organized components and utilities
- **Accessibility**: ARIA labels and semantic HTML

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript
- **Styling**: Tailwind CSS, Custom CSS utilities
- **Build Tool**: Vite
- **Animations**: Lottie React
- **Code Quality**: ESLint, TypeScript strict mode

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/Gamze0309/Gamze-Ercan-Portfolio.git

# Navigate to project directory
cd Gamze-Ercan-Portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

## 🏗️ Project Structure

```
src/
├── components/      # React components
├── data/            # Static data (projects, experiences)
├── types/           # TypeScript type definitions
├── constants/       # Application constants
├── assets/          # Images, animations
└── index.css        # Global styles and utilities
```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Customization

Most of the content lives in plain data and component files, so you can update it without touching the layout:

- `src/data/projects.ts` - project cards (title, description, tags, link)
- `src/data/experiences.ts` - experience cards (role, company, period, description)
- `src/components/Introduction.tsx` - headline and rotating roles
- `src/components/Information.tsx` - personal values section
- `src/index.css` - shared component styles such as `.card-base`

## 🌐 Deployment

Run `npm run build` to create the `dist/` folder. The build also copies `index.html` to `404.html`, so client-side routes work on static hosts such as GitHub Pages. Upload the contents of `dist/` to your host.

## 📧 Contact

- **LinkedIn**: [linkedin.com/in/gamze-ipek](http://linkedin.com/in/gamze-ipek)

---

Built with ❤️ by Gamze Ercan
