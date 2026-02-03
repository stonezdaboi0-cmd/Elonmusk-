import { Truck, MapPin, Clock, Shield, Package, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

const shippingRegions = [
  {
    region: "United States (Continental)",
    deliveryTime: "7-14 business days",
    cost: "$1,500",
    notes: "Free delivery to Tesla service centers",
  },
  {
    region: "Alaska & Hawaii",
    deliveryTime: "14-21 business days",
    cost: "$2,500",
    notes: "Ocean freight included",
  },
  {
    region: "Canada",
    deliveryTime: "10-18 business days",
    cost: "$2,000",
    notes: "Customs clearance included",
  },
  {
    region: "Europe",
    deliveryTime: "21-35 business days",
    cost: "$4,500",
    notes: "Delivered to nearest Tesla center",
  },
  {
    region: "Australia",
    deliveryTime: "30-45 business days",
    cost: "$5,500",
    notes: "Right-hand drive conversion available",
  },
  {
    region: "Other International",
    deliveryTime: "45-60 business days",
    cost: "Contact us",
    notes: "Subject to import regulations",
  },
];

const deliverySteps = [
  {
    icon: Package,
    title: "Order Confirmation",
    description: "You'll receive an email confirming your win and delivery details within 48 hours.",
  },
  {
    icon: Truck,
    title: "Vehicle Preparation",
    description: "Your Tesla is prepared at the factory with a full inspection and charging.",
  },
  {
    icon: Globe,
    title: "Shipping & Transit",
    description: "Tracked shipping with real-time updates on your vehicle's journey.",
  },
  {
    icon: MapPin,
    title: "Delivery",
    description: "White-glove delivery to your home or nearest Tesla service center.",
  },
];

const DeliveryInfo = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="w-16 h-16 rounded-full bg-primary-foreground/20 flex items-center justify-center mx-auto mb-4">
            <Truck className="w-8 h-8" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Delivery Information
          </h1>
          <p className="text-primary-foreground/80 max-w-md mx-auto">
            Everything you need to know about receiving your Tesla prize
          </p>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {/* Delivery Process */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">
            How Delivery Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {deliverySteps.map((step, index) => (
              <Card key={step.title} className="text-center relative">
                <CardHeader>
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mt-4 mb-2">
                    <step.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Shipping Regions Table */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-center mb-8">
            Shipping Costs by Region
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-muted">
                  <th className="text-left p-4 font-semibold border-b">Region</th>
                  <th className="text-left p-4 font-semibold border-b">Delivery Time</th>
                  <th className="text-left p-4 font-semibold border-b">Shipping Cost</th>
                  <th className="text-left p-4 font-semibold border-b">Notes</th>
                </tr>
              </thead>
              <tbody>
                {shippingRegions.map((region, index) => (
                  <tr key={region.region} className={index % 2 === 0 ? "bg-background" : "bg-muted/30"}>
                    <td className="p-4 border-b">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span className="font-medium">{region.region}</span>
                      </div>
                    </td>
                    <td className="p-4 border-b">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <span>{region.deliveryTime}</span>
                      </div>
                    </td>
                    <td className="p-4 border-b font-semibold text-primary">{region.cost}</td>
                    <td className="p-4 border-b text-sm text-muted-foreground">{region.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Insurance & Protection */}
        <section className="mb-16">
          <Card className="bg-muted/30">
            <CardHeader className="text-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <CardTitle>Full Insurance Coverage</CardTitle>
              <CardDescription>Your prize is protected every step of the way</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <h4 className="font-semibold mb-1">Transit Insurance</h4>
                  <p className="text-sm text-muted-foreground">Full coverage during shipping</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Damage Protection</h4>
                  <p className="text-sm text-muted-foreground">Any shipping damage fully covered</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Delivery Guarantee</h4>
                  <p className="text-sm text-muted-foreground">Refund if delivery is delayed 30+ days</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Navigation Buttons */}
        <div className="text-center">
          <Button
            variant="outline"
            onClick={() => navigate("/")}
            className="mr-4"
          >
            Back to Home
          </Button>
          <Button
            onClick={() => navigate("/catalog")}
          >
            View Tesla Models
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

export default DeliveryInfo;
