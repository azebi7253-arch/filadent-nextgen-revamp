import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Smile, 
  Zap, 
  Shield, 
  Heart, 
  Sparkles, 
  Stethoscope,
  ArrowRight
} from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Smile,
      title: "Cosmetic Dentistry",
      description: "Transform your smile with advanced cosmetic procedures including veneers, whitening, and smile makeovers.",
      features: ["Porcelain Veneers", "Teeth Whitening", "Smile Design", "Composite Bonding"]
    },
    {
      icon: Shield,
      title: "Preventive Care",
      description: "Comprehensive preventive treatments to maintain your oral health and prevent future dental problems.",
      features: ["Regular Checkups", "Deep Cleaning", "Fluoride Treatment", "Oral Cancer Screening"]
    },
    {
      icon: Zap,
      title: "Emergency Dentistry",
      description: "24/7 emergency dental care for urgent situations. We're here when you need us most.",
      features: ["Pain Relief", "Trauma Care", "Same-Day Treatment", "24/7 Availability"]
    },
    {
      icon: Heart,
      title: "Oral Surgery",
      description: "Advanced surgical procedures performed by experienced specialists with modern techniques.",
      features: ["Wisdom Teeth Removal", "Dental Implants", "Bone Grafting", "Extractions"]
    },
    {
      icon: Sparkles,
      title: "Orthodontics",
      description: "Straighten your teeth with traditional braces or modern clear aligners for all ages.",
      features: ["Metal Braces", "Clear Aligners", "Retainers", "Adult Orthodontics"]
    },
    {
      icon: Stethoscope,
      title: "Pediatric Dentistry",
      description: "Specialized dental care for children in a comfortable, friendly environment.",
      features: ["Child-Friendly Care", "Preventive Education", "Sealants", "Growth Monitoring"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Our Professional Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Comprehensive dental care using the latest technology and techniques. 
            From routine cleanings to advanced procedures, we're your trusted partner in oral health.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={service.title} 
              className="medical-card group cursor-pointer border-0"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-primary rounded-full flex items-center justify-center group-hover:animate-glow">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Button 
                  variant="outline" 
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300"
                >
                  Learn More
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <Button variant="medical" size="lg" className="animate-glow">
            Schedule Your Consultation Today
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;