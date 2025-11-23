import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import eggsImage from "@/assets/eggs-product.jpg";
import chickenImage from "@/assets/chicken-product.jpg";
import seasonalImage from "@/assets/seasonal-product.jpg";

const Products = () => {
  const products = [
    {
      image: eggsImage,
      title: "Œufs Frais de Ferme",
      description: "Œufs biologiques de poules élevées en plein air, riches en nutriments et au goût authentique",
      price: "Prix sur demande",
      alt: "Fresh farm eggs"
    },
    {
      image: chickenImage,
      title: "Poulet Beldi",
      description: "Poulets fermiers élevés naturellement, disponibles vivants ou préparés selon vos besoins",
      price: "Prix sur demande",
      alt: "Free-range chicken"
    },
    {
      image: seasonalImage,
      title: "Produits de Saison",
      description: "Légumes et produits frais de notre ferme, cultivés sans pesticides",
      price: "Selon disponibilité",
      alt: "Seasonal farm products"
    }
  ];

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="products" className="py-20 bg-background">
      <div className="container px-4">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
            Nos Produits
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Des produits frais et naturels, directement de notre ferme à votre table
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {products.map((product, index) => (
            <Card 
              key={index}
              className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-2"
            >
              <div className="aspect-square overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.alt}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-xl">{product.title}</CardTitle>
                <CardDescription className="text-base">
                  {product.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-lg font-semibold text-primary">
                  {product.price}
                </p>
              </CardContent>
              <CardFooter>
                <Button 
                  className="w-full bg-primary hover:bg-primary/90"
                  onClick={scrollToContact}
                >
                  Commander
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
