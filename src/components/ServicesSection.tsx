import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Smartphone, 
  Palette, 
  Database, 
  Cloud, 
  Shield, 
  Rocket,
  Settings,
  Users,
  Zap
} from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      icon: Smartphone,
      title: "Desenvolvimento de Apps",
      description: "Criamos aplicativos Flutter nativos para iOS e Android com performance excepcional e design moderno.",
      features: ["Flutter nativo", "UI/UX responsivo", "Performance otimizada"],
      color: "bg-gradient-primary"
    },
    {
      icon: Palette,
      title: "Design & Prototipagem",
      description: "Designs únicos e interfaces intuitivas que proporcionam a melhor experiência para seus usuários.",
      features: ["Design System", "Protótipos interativos", "Testes de usabilidade"],
      color: "bg-gradient-earth"
    },
    {
      icon: Database,
      title: "Backend & APIs",
      description: "Integrações robustas com APIs, bancos de dados e serviços em nuvem para apps completos.",
      features: ["APIs RESTful", "Banco de dados", "Cloud integration"],
      color: "bg-gradient-tech"
    },
    {
      icon: Shield,
      title: "Segurança & Qualidade",
      description: "Código seguro, testes automatizados e as melhores práticas de desenvolvimento mobile.",
      features: ["Testes automatizados", "Código seguro", "Code review"],
      color: "bg-gradient-primary"
    },
    {
      icon: Rocket,
      title: "Deploy & Publicação",
      description: "Cuidamos de todo o processo de publicação nas lojas App Store e Google Play.",
      features: ["Publicação nas lojas", "CI/CD", "Monitoramento"],
      color: "bg-gradient-earth"
    },
    {
      icon: Settings,
      title: "Suporte & Manutenção",
      description: "Suporte contínuo, atualizações e melhorias para manter seu app sempre atualizado.",
      features: ["Suporte 24/7", "Atualizações", "Bug fixes"],
      color: "bg-gradient-tech"
    }
  ];

  const scrollToContact = () => {
    const element = document.getElementById('contato');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="servicos" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Nossos <span className="text-primary">Serviços</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Da semente à colheita, oferecemos todos os serviços necessários para 
              fazer seu aplicativo Flutter crescer e prosperar no mercado.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {services.map((service, index) => (
              <Card 
                key={index} 
                className="group hover:shadow-strong transition-all duration-500 hover:scale-105 border-border/50 overflow-hidden"
              >
                <CardHeader className="relative">
                  <div className={`${service.color} p-4 rounded-lg w-fit mb-4 shadow-medium group-hover:shadow-glow transition-all duration-300`}>
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl text-foreground group-hover:text-primary transition-colors">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Zap className="h-4 w-4 text-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Process Section */}
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold mb-8 text-foreground">
              Nosso Processo de <span className="text-primary">Cultivo</span>
            </h3>
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">1</span>
                </div>
                <h4 className="font-semibold mb-2">Plantio</h4>
                <p className="text-sm text-muted-foreground">Entendemos sua ideia e planejamos o projeto</p>
              </div>
              <div className="text-center">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">2</span>
                </div>
                <h4 className="font-semibold mb-2">Crescimento</h4>
                <p className="text-sm text-muted-foreground">Desenvolvemos com metodologias ágeis</p>
              </div>
              <div className="text-center">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">3</span>
                </div>
                <h4 className="font-semibold mb-2">Florescimento</h4>
                <p className="text-sm text-muted-foreground">Testes rigorosos e refinamentos</p>
              </div>
              <div className="text-center">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">4</span>
                </div>
                <h4 className="font-semibold mb-2">Colheita</h4>
                <p className="text-sm text-muted-foreground">Lançamento e suporte contínuo</p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <Button 
              variant="hero" 
              size="xl"
              onClick={scrollToContact}
              className="text-lg"
            >
              Começar Meu Projeto
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;