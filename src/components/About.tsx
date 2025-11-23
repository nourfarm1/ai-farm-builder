import { Sprout, Heart, Award } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Sprout,
      title: "Œufs Frais",
      description: "Collectés quotidiennement de nos poules élevées en plein air"
    },
    {
      icon: Heart,
      title: "Poulets Sains",
      description: "Élevage naturel sans hormones ni antibiotiques"
    },
    {
      icon: Award,
      title: "Agriculture Naturelle",
      description: "Alimentation 100% naturelle et éthique"
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
            À Propos de Nour Farm
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Nour Farm est une ferme familiale marocaine dédiée à l'élevage de poules en plein air 
            et à la production d'œufs frais biologiques. Nous croyons en une agriculture respectueuse 
            de l'environnement et du bien-être animal, pour offrir à nos clients des produits 
            de qualité exceptionnelle.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="text-center p-6 rounded-2xl bg-card hover:shadow-lg transition-all duration-300 hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
