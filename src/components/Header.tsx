import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Github, Instagram } from "lucide-react";
import appFarmLogo from "@/assets/app-farm-logo.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 w-full bg-background/95 backdrop-blur-md z-50 border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src={appFarmLogo} 
              alt="App Farm Logo" 
              className="h-12 w-auto animate-float"
            />
          </div>

          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('inicio')} className="text-foreground hover:text-primary transition-colors font-medium">Início</button>
            <button onClick={() => scrollToSection('sobre')} className="text-foreground hover:text-primary transition-colors font-medium">Sobre</button>
            <button onClick={() => scrollToSection('servicos')} className="text-foreground hover:text-primary transition-colors font-medium">Serviços</button>
            <button onClick={() => scrollToSection('contato')} className="text-foreground hover:text-primary transition-colors font-medium">Contato</button>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2 hover:bg-accent rounded-lg transition-colors">
              <Github className="h-5 w-5" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 hover:bg-accent rounded-lg transition-colors">
              <Instagram className="h-5 w-5" />
            </a>
            <Button variant="hero" size="lg" onClick={() => scrollToSection('contato')}>
              Começar Projeto
            </Button>
          </div>

          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        {isMenuOpen && (
          <div className="md:hidden mt-4 py-4 border-t border-border animate-fade-in">
            {/* Menu mobile content */}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
