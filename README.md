# Diwakar Kumar - Portfolio Website

A modern, responsive portfolio website built with React, TypeScript, and Vite. Features a sleek cyberpunk-inspired design with smooth animations and interactive components.

![Portfolio Preview](https://img.shields.io/badge/React-18.2.0-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5.2.2-blue) ![Vite](https://img.shields.io/badge/Vite-5.0.8-purple)

## 🚀 Features

- ⚡ Built with **React 18** and **TypeScript**
- 🎨 Modern cyberpunk-inspired design with electric green accents
- 📱 Fully responsive across all devices
- ✨ Smooth scroll animations and interactive hover effects
- 🎯 Clean component architecture
- 🔥 Fast development with Vite
- 💻 Production-ready code

## 🛠️ Tech Stack

- **Frontend Framework:** React 18
- **Language:** TypeScript
- **Build Tool:** Vite
- **Styling:** Pure CSS with CSS Variables
- **Fonts:** Archivo, IBM Plex Mono (Google Fonts)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher)
- **npm** or **yarn**

## 🔧 Installation

1. **Clone the repository**
```bash
git clone https://github.com/diwakar/portfolio-website.git
cd portfolio-website
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Add your profile photo**
   - Place your profile photo in the `public` folder
   - Rename it to `profile.jpg`
   - Or update the image path in `src/components/Hero.tsx`

## 🎮 Development

Start the development server:

```bash
npm run dev
# or
yarn dev
```

The site will be available at `http://localhost:5173`

## 🏗️ Build for Production

Build the project:

```bash
npm run build
# or
yarn build
```

Preview the production build:

```bash
npm run preview
# or
yarn preview
```

## 📁 Project Structure

```
portfolio-website/
├── public/              # Static assets
│   └── profile.jpg      # Your profile photo
├── src/
│   ├── components/      # React components
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   ├── Achievements.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── styles/          # Global styles
│   │   └── index.css
│   ├── App.tsx          # Main App component
│   └── main.tsx         # Entry point
├── index.html           # HTML template
├── package.json         # Dependencies
├── tsconfig.json        # TypeScript config
├── vite.config.ts       # Vite config
└── README.md
```

## 🎨 Customization

### Update Personal Information

1. **Projects:** Edit `src/components/Projects.tsx`
2. **Skills:** Edit `src/components/Skills.tsx`
3. **Experience:** Edit `src/components/Experience.tsx`
4. **Achievements:** Edit `src/components/Achievements.tsx`
5. **Contact Links:** Edit `src/components/Contact.tsx`

### Update Colors

Edit CSS variables in `src/styles/index.css`:

```css
:root {
  --electric: #00ff88;    /* Primary accent */
  --dark: #0a0a0a;        /* Background */
  --blue: #4cc9f0;        /* Secondary accent */
  --accent: #ff6b35;      /* Tertiary accent */
}
```

## 🌐 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Deploy!

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [Netlify](https://netlify.com)
3. Connect your repository
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Deploy!

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Diwakar Kumar**
- Email: diwakarwork2023@gmail.com
- GitHub: [@diwakar](https://github.com/diwakar)
- LinkedIn: [Diwakar Kumar](https://linkedin.com/in/diwakar)
- LeetCode: [@diwakar](https://leetcode.com/diwakar)

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## ⭐ Show your support

Give a ⭐️ if you like this project!

---

Built with ❤️ and ☕ by Diwakar Kumar
