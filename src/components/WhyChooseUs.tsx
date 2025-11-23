import { Leaf, Shield, Clock, Truck, Users, BadgeCheck } from "lucide-react";

const WhyChooseUs = () => {
  const reasons = [
    {
      icon: Leaf,
      title: "100% Frais Quotidien",
      description: "Produits collectés et livrés le jour même"
    },
    {
      icon: Shield,
      title: "Alimentation Naturelle",
      description: "Nourriture bio sans additifs chimiques"
    },
    {
      icon: Clock,
      title: "Élevage en Plein Air",
      description: "Poules libres dans un environnement naturel"
    },
    {
      icon: Truck,
      title: "Livraison Rapide",
      description: "Service de livraison dans les grandes villes"
    },
    {
      icon: Users,
      title: "Confiance Client",
      description: "Des centaines de clients satisfaits"
    },
    {
      icon: BadgeCheck,
      title: "Qualité Garantie",
      description: "Produits certifiés et contrôlés"
    }
  ];

  return (
    <section className="py-20 bg-primary/5">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
            Pourquoi Choisir Nour Farm ?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Notre engagement envers la qualité et la satisfaction de nos clients
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {reasons.map((reason, index) => (
            <div 
              key={index}
              className="p-6 rounded-xl bg-card border-2 border-border hover:border-primary hover:shadow-lg transition-all duration-300"
            >
              <div className="w-14 h-14 mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <reason.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">
                {reason.title}
              </h3>
              <p className="text-muted-foreground">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
