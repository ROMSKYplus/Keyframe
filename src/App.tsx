import { ThemeProvider } from './components/ThemeProvider';
import { LanguageProvider } from './components/LanguageProvider';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="video-editor-theme">
      <LanguageProvider defaultLanguage="en">
        <div className="min-h-screen bg-background text-foreground">
          <Navigation />
          <HeroSection />
          <AboutSection />
          <PortfolioSection />
          <ServicesSection />
          <TestimonialsSection />
          <ContactSection />
          <Footer />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}