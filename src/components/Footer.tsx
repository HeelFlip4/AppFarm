import { Github, Instagram, Heart } from "lucide-react";
import appFarmLogo from '/assets/app-farm-logo.png';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-foreground text-white py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {/* Logo & Description */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <img 
                  src={appFarmLogo} 
                  alt="App Farm Logo" 
                  className="h-10 w-auto"
                />
              </div>
              <p className="text-white/80 leading-relaxed mb-6 max-w-md">
                Cultivamos aplicativos Flutter excepcionais com tecnologia moderna 
                e paixão pelo desenvolvimento mobile.
              </p>
              <div className="flex gap-4">
                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-white/10 hover:bg-white/20 p-3 rounded-lg transition-all duration-300 hover:scale-110"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-white/10 hover:bg-white/20 p-3 rounded-lg transition-all duration-300 hover:scale-110"
                >
                  <Instagram className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-lg mb-4">Navegação</h4>
              <ul className="space-y-3">
                <li>
                  <button 
                    onClick={() => scrollToSection('inicio')}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    Início
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('sobre')}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    Sobre
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('servicos')}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    Serviços
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('contato')}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    Contato
                  </button>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold text-lg mb-4">Serviços</h4>
              <ul className="space-y-3 text-white/80">
                <li>Desenvolvimento Flutter</li>
                <li>Design de Apps</li>
                <li>Backend & APIs</li>
                <li>Publicação nas Lojas</li>
                <li>Suporte & Manutenção</li>
              </ul>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-white/20 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-white/60 text-sm">
                © {currentYear} App Farm. Todos os direitos reservados.
              </p>
              <p className="text-white/60 text-sm flex items-center gap-1">
                Feito com <Heart className="h-4 w-4 text-red-400" /> usando Flutter & React
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;