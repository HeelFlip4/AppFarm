import { Card, CardContent } from "@/components/ui/card";
import { Sprout, Target, Users, Trophy } from "lucide-react";

const AboutSection = () => {
  const stats = [
    { icon: Sprout, number: "50+", label: "Apps Cultivados" },
    { icon: Users, number: "30+", label: "Clientes Satisfeitos" },
    { icon: Target, number: "100%", label: "Foco em Qualidade" },
    { icon: Trophy, number: "3+", label: "Anos de Experiência" },
  ];

  return (
    <section id="sobre" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Nossa <span className="text-primary">Fazenda</span> Digital
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Somos uma empresa jovem e moderna que combina a tradição do cultivo cuidadoso 
              com a inovação tecnológica do Flutter para criar aplicativos excepcionais.
            </p>
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                Cultivamos Tecnologia com Paixão
              </h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Na App Farm, acreditamos que desenvolver aplicativos é como cultivar uma plantação: 
                  requer paciência, dedicação e o conhecimento certo para fazer as ideias crescerem 
                  e florescerem.
                </p>
                <p>
                  Nossa equipe combina years de experiência em desenvolvimento com Flutter, 
                  sempre focando em criar soluções que não apenas funcionam, mas que encantam 
                  usuários e geram resultados reais para nossos clientes.
                </p>
                <p>
                  Cada projeto é tratado como uma semente especial, recebendo todo o cuidado 
                  e atenção necessários para crescer e se transformar em um aplicativo robusto, 
                  escalável e bem-sucedido.
                </p>
              </div>
            </div>

            <div className="relative">
              <Card className="bg-gradient-primary p-8 text-white shadow-strong">
                <CardContent className="p-0">
                  <h4 className="text-2xl font-bold mb-4">Nossa Missão</h4>
                  <p className="text-white/90 leading-relaxed">
                    Transformar ideias em aplicativos Flutter de alta qualidade, 
                    utilizando as melhores práticas de desenvolvimento e sempre 
                    priorizando a experiência do usuário e a performance.
                  </p>
                </CardContent>
              </Card>
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-earth-gold/20 rounded-full animate-float" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-primary/20 rounded-full animate-float" style={{ animationDelay: '1s' }} />
            </div>
          </div>

          {/* Stats */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-medium transition-all duration-300 hover:scale-105 bg-gradient-to-br from-white to-muted/50">
                <CardContent className="p-0">
                  <stat.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <div className="text-3xl font-bold text-foreground mb-2">{stat.number}</div>
                  <div className="text-muted-foreground font-medium">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;