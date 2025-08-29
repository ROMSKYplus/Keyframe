# Portfolio Website

A modern, responsive portfolio website built with React, TypeScript, and Tailwind CSS. Features dark mode support and Khmer language localization.

## Features

- 🌓 Dark/Light mode toggle with system preference detection
- 🌍 Bilingual support (English/Khmer)
- 📱 Fully responsive design
- ⚡ Fast and modern with Vite
- 🎨 Beautiful UI with Tailwind CSS
- 🔧 TypeScript for type safety

## Quick Start

### Prerequisites

Make sure you have Node.js installed on your machine (version 16 or higher recommended).

### Installation

1. **Clone or download the project files** to your local machine
2. **Navigate to the project directory** in your terminal
3. **Install dependencies:**
   ```bash
   npm install
   ```

### Running the Development Server

Start the development server:
```bash
npm run dev
```

The website will be available at `http://localhost:5173`

### Other Commands

- **Build for production:** `npm run build`
- **Preview production build:** `npm run preview`
- **Lint code:** `npm run lint`

## Project Structure

```
├── components/           # React components
│   ├── ui/              # Shadcn UI components
│   ├── Navigation.tsx   # Main navigation component
│   ├── HeroSection.tsx  # Hero section
│   └── ...              # Other sections
├── styles/              # CSS files
│   └── globals.css      # Global styles with Tailwind
├── App.tsx              # Main application component
├── main.tsx             # Application entry point
└── index.html           # HTML template
```

## Customization

- **Theme colors:** Edit `/styles/globals.css` to modify the color scheme
- **Content:** Update the components in `/components/` to change the website content
- **Languages:** Modify `/components/LanguageProvider.tsx` to add more languages or update translations

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS v4** - Styling framework
- **Lucide React** - Icons
- **Shadcn UI** - UI components