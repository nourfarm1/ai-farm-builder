import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Fatima A.",
      text: "Les œufs sont vraiment frais, on sent la différence dès la première cuisson. Je recommande fortement Nour Farm !",
      rating: 5
    },
    {
      name: "Yassine El Idrissi",
      text: "الدجاج البلدي عندهم خطير ما شاء الله، صحي وطري، والخدمة فوق المستوى.",
      rating: 5
    },
    {
      name: "Imane B.",
      text: "Livraison rapide et qualité exceptionnelle. Les œufs ont un goût authentique comme à la campagne.",
      rating: 5
    },
    {
      name: "Mohamed R.",
      text: "جربت البيض والدجاج، وكلشي كان زوين بزاف. الصراحة أحسن مزرعة تعاملت معها.",
      rating: 5
    },
    {
      name: "Soukaina L.",
      text: "Franchement un service impeccable. Les poulets sont propres et très bien élevés.",
      rating: 5
    },
    {
      name: "Hassan Alami",
      text: "البيض طري بزاف و اللون ديالو أصفر غامق، هذا دليل على الجودة.",
      rating: 5
    },
    {
      name: "Amina K.",
      text: "Très satisfaite ! Les produits sont naturels, le goût est au top, et les prix sont raisonnables.",
      rating: 5
    },
    {
      name: "Othmane B.",
      text: "خدمتهم رائعة، والناس اللي كيخدمو محترمين. شكراً Nour Farm على الجودة.",
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
            Témoignages Clients
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ce que nos clients disent de nos produits
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="hover:shadow-lg transition-all duration-300 border-2"
            >
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  "{testimonial.text}"
                </p>
                <p className="font-semibold text-foreground">
                  {testimonial.name}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
