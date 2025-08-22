import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Award, 
  Users, 
  Clock, 
  MapPin, 
  CheckCircle,
  Star
} from "lucide-react";
import dentistImage from "@/assets/dentist-care.jpg";
import dentalToolsImage from "@/assets/dental-tools.jpg";

const About = () => {
  const achievements = [
    { icon: Award, number: "20+", label: "Years of Excellence" },
    { icon: Users, number: "15,000+", label: "Happy Patients" },
    { icon: CheckCircle, number: "99%", label: "Success Rate" },
    { icon: Star, number: "4.9", label: "Patient Rating" }
  ];

  const features = [
    "State-of-the-art equipment and technology",
    "Experienced team of dental specialists",
    "Comprehensive treatment planning",
    "Patient-centered approach to care",
    "Modern, comfortable facility",
    "Flexible payment and insurance options"
  ];

  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Main About Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="space-y-8 animate-fade-in">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
                Excellence in Dental Care Since 2004
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                At Filadent, we believe that every patient deserves exceptional dental care. 
                Our commitment to excellence, combined with cutting-edge technology and 
                compassionate care, has made us Pakistan's trusted choice for comprehensive dental services.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From routine preventive care to complex oral surgeries, our team of skilled 
                professionals is dedicated to helping you achieve and maintain optimal oral health 
                in a comfortable, modern environment.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {achievements.map((achievement) => (
                <Card key={achievement.label} className="medical-card text-center p-6 border-0">
                  <CardContent className="p-0">
                    <achievement.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                    <div className="text-2xl font-bold text-primary mb-1">{achievement.number}</div>
                    <div className="text-sm text-muted-foreground">{achievement.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Button variant="medical" size="lg" className="animate-glow">
              Meet Our Team
            </Button>
          </div>

          <div className="relative animate-slide-up">
            <div className="relative">
              <img 
                src={dentistImage} 
                alt="Professional dental care at Filadent" 
                className="rounded-2xl shadow-medical w-full h-auto"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32">
                <img 
                  src={dentalToolsImage} 
                  alt="Modern dental equipment" 
                  className="rounded-xl shadow-soft w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="bg-card rounded-3xl p-8 md:p-12 medical-card">
          <h3 className="text-3xl font-bold text-center mb-12 text-foreground">
            Why Choose Filadent?
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="flex items-start gap-4 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CheckCircle className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                <span className="text-muted-foreground">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Location & Hours */}
        <div className="grid md:grid-cols-2 gap-8 mt-16">
          <Card className="medical-card p-8 border-0">
            <div className="flex items-center gap-4 mb-6">
              <MapPin className="w-8 h-8 text-primary" />
              <h3 className="text-2xl font-bold text-foreground">Our Location</h3>
            </div>
            <div className="space-y-3 text-muted-foreground">
              <p>123 Medical Center Road</p>
              <p>Lahore, Punjab, Pakistan</p>
              <p>Phone: +92-XXX-XXXXXXX</p>
              <p>Email: info@filadent.com.pk</p>
            </div>
          </Card>

          <Card className="medical-card p-8 border-0">
            <div className="flex items-center gap-4 mb-6">
              <Clock className="w-8 h-8 text-primary" />
              <h3 className="text-2xl font-bold text-foreground">Opening Hours</h3>
            </div>
            <div className="space-y-3 text-muted-foreground">
              <div className="flex justify-between">
                <span>Monday - Friday:</span>
                <span>9:00 AM - 8:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Saturday:</span>
                <span>9:00 AM - 6:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday:</span>
                <span>Emergency Only</span>
              </div>
              <div className="flex justify-between font-semibold text-primary">
                <span>Emergency:</span>
                <span>24/7 Available</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default About;