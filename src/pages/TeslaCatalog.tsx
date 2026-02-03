import { CheckCircle, Battery, Gauge, Car, Truck, Palette, Zap, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

const teslaModels = [
  {
    name: "Model 3",
    tagline: "The most affordable Tesla",
    price: "$38,990",
    range: "272 miles",
    acceleration: "5.8s 0-60 mph",
    topSpeed: "140 mph",
    seating: "5 adults",
    colors: ["Pearl White", "Solid Black", "Midnight Silver", "Ultra Red", "Quicksilver"],
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&h=400&fit=crop",
    features: ["Autopilot included", "15\" touchscreen", "Glass roof", "Premium audio system"],
    interior: "Minimalist design with all controls on the central display",
  },
  {
    name: "Model Y",
    tagline: "Versatile SUV for every lifestyle",
    price: "$43,990",
    range: "310 miles",
    acceleration: "5.0s 0-60 mph",
    topSpeed: "135 mph",
    seating: "5-7 adults",
    colors: ["Pearl White", "Solid Black", "Midnight Silver", "Ultra Red", "Quicksilver"],
    image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=600&h=400&fit=crop",
    features: ["AWD available", "76 cu ft cargo", "7 seats optional", "Tow package available"],
    interior: "Spacious cabin with panoramic glass roof and heated seats",
  },
  {
    name: "Model S",
    tagline: "Ultimate performance sedan",
    price: "$74,990",
    range: "405 miles",
    acceleration: "3.1s 0-60 mph",
    topSpeed: "200 mph",
    seating: "5 adults",
    colors: ["Pearl White", "Solid Black", "Midnight Cherry Red", "Ultra Red", "Quicksilver"],
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600&h=400&fit=crop",
    features: ["Tri Motor AWD", "Gaming computer", "Premium audio", "Plaid mode available"],
    interior: "Yoke steering wheel option with 17\" cinematic display",
  },
  {
    name: "Model X",
    tagline: "Luxury SUV with falcon wing doors",
    price: "$79,990",
    range: "348 miles",
    acceleration: "3.8s 0-60 mph",
    topSpeed: "163 mph",
    seating: "6-7 adults",
    colors: ["Pearl White", "Solid Black", "Midnight Cherry Red", "Ultra Red", "Quicksilver"],
    image: "https://images.unsplash.com/photo-1566055909643-a51b4271d542?w=600&h=400&fit=crop",
    features: ["Falcon Wing Doors", "6 or 7 seats", "HEPA filtration", "Bioweapon Defense Mode"],
    interior: "Premium white or black interior with heated/cooled seats",
  },
  {
    name: "Cybertruck",
    tagline: "Built for any adventure",
    price: "$60,990",
    range: "340 miles",
    acceleration: "4.1s 0-60 mph",
    topSpeed: "130 mph",
    seating: "5 adults",
    colors: ["Stainless Steel", "Satin Black Wrap", "Matte White Wrap"],
    image: "https://images.unsplash.com/photo-1707833558984-3293e794031c?w=600&h=400&fit=crop",
    features: ["Stainless steel body", "Adaptive air suspension", "11,000 lb towing", "Armor glass"],
    interior: "17\" touchscreen with marble-style dashboard",
  },
];

const TeslaCatalog = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Success Header */}
      <header className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="w-16 h-16 rounded-full bg-primary-foreground/20 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            You're Entered to Win!
          </h1>
          <p className="text-primary-foreground/80 max-w-md mx-auto">
            Your entry has been submitted. While you wait, explore the amazing Tesla lineup below!
          </p>
        </div>
      </header>

      {/* Delivery Info Banner */}
      <div className="bg-muted border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Truck className="w-5 h-5 text-primary" />
              <span className="text-sm">
                <strong>Free delivery</strong> to Tesla service centers nationwide
              </span>
            </div>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => navigate("/delivery")}
            >
              View Delivery Info
            </Button>
          </div>
        </div>
      </div>

      {/* Tesla Models Grid */}
      <main className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-center mb-8">
          Explore Tesla Models
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {teslaModels.map((model) => (
            <Card key={model.name} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video overflow-hidden">
                <img
                  src={model.image}
                  alt={model.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{model.name}</span>
                  <span className="text-primary font-bold">{model.price}</span>
                </CardTitle>
                <CardDescription>{model.tagline}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Performance Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                  <div className="bg-muted rounded-lg p-3 text-center">
                    <Battery className="w-4 h-4 mx-auto mb-1 text-primary" />
                    <p className="font-semibold">{model.range}</p>
                    <p className="text-xs text-muted-foreground">Range</p>
                  </div>
                  <div className="bg-muted rounded-lg p-3 text-center">
                    <Gauge className="w-4 h-4 mx-auto mb-1 text-primary" />
                    <p className="font-semibold">{model.acceleration}</p>
                    <p className="text-xs text-muted-foreground">0-60 mph</p>
                  </div>
                  <div className="bg-muted rounded-lg p-3 text-center">
                    <Zap className="w-4 h-4 mx-auto mb-1 text-primary" />
                    <p className="font-semibold">{model.topSpeed}</p>
                    <p className="text-xs text-muted-foreground">Top Speed</p>
                  </div>
                  <div className="bg-muted rounded-lg p-3 text-center">
                    <Users className="w-4 h-4 mx-auto mb-1 text-primary" />
                    <p className="font-semibold">{model.seating}</p>
                    <p className="text-xs text-muted-foreground">Seating</p>
                  </div>
                </div>

                {/* Colors */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Palette className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium">Available Colors</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {model.colors.map((color) => (
                      <span 
                        key={color} 
                        className="text-xs bg-muted px-2 py-1 rounded-full"
                      >
                        {color}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div>
                  <p className="text-sm font-medium mb-2">Key Features</p>
                  <ul className="grid grid-cols-2 gap-1 text-sm">
                    {model.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2">
                        <Car className="w-3 h-3 text-primary flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Interior */}
                <div className="text-sm text-muted-foreground border-t border-border pt-3">
                  <strong>Interior:</strong> {model.interior}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-12 space-x-4">
          <Button
            variant="outline"
            onClick={() => navigate("/")}
          >
            Back to Home
          </Button>
          <Button
            variant="outline"
            onClick={() => navigate("/delivery")}
          >
            <Truck className="w-4 h-4 mr-2" />
            Delivery Info
          </Button>
          <Button
            onClick={() => window.open("https://tesla.com", "_blank")}
          >
            Visit Tesla.com
          </Button>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2026 Tesla Giveaway. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default TeslaCatalog;
