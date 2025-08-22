import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send,
  Calendar,
  MessageSquare,
  Stethoscope
} from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Ready to start your journey to better oral health? Contact us today to schedule 
            your appointment or learn more about our services.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="medical-card border-0 p-6">
              <CardHeader className="p-0 mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-xl">Call Us</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-0 space-y-2">
                <p className="font-semibold text-primary">+92-XXX-XXXXXXX</p>
                <p className="text-sm text-muted-foreground">General Inquiries</p>
                <p className="font-semibold text-accent">+92-XXX-XXXXXXX</p>
                <p className="text-sm text-muted-foreground">24/7 Emergency</p>
              </CardContent>
            </Card>

            <Card className="medical-card border-0 p-6">
              <CardHeader className="p-0 mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-xl">Email Us</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-0 space-y-2">
                <p className="font-semibold text-primary">info@filadent.com.pk</p>
                <p className="text-sm text-muted-foreground">General Information</p>
                <p className="font-semibold text-primary">appointments@filadent.com.pk</p>
                <p className="text-sm text-muted-foreground">Appointment Booking</p>
              </CardContent>
            </Card>

            <Card className="medical-card border-0 p-6">
              <CardHeader className="p-0 mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-xl">Visit Us</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-0 space-y-2">
                <p className="font-semibold">123 Medical Center Road</p>
                <p className="text-muted-foreground">Gulberg III, Lahore</p>
                <p className="text-muted-foreground">Punjab, Pakistan</p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="medical-card border-0 p-8">
              <CardHeader className="p-0 mb-8">
                <CardTitle className="text-2xl flex items-center gap-3">
                  <MessageSquare className="w-7 h-7 text-primary" />
                  Send Us a Message
                </CardTitle>
              </CardHeader>
              
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="Enter your first name" className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Enter your last name" className="mt-2" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="Enter your email" className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" placeholder="Enter your phone number" className="mt-2" />
                  </div>
                </div>

                <div>
                  <Label htmlFor="service">Service Interested In</Label>
                  <select 
                    id="service" 
                    className="w-full mt-2 px-3 py-2 border border-input rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="">Select a service</option>
                    <option value="consultation">General Consultation</option>
                    <option value="cosmetic">Cosmetic Dentistry</option>
                    <option value="orthodontics">Orthodontics</option>
                    <option value="surgery">Oral Surgery</option>
                    <option value="emergency">Emergency Care</option>
                    <option value="pediatric">Pediatric Dentistry</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea 
                    id="message" 
                    placeholder="Tell us about your dental needs or questions..." 
                    className="mt-2 min-h-32" 
                  />
                </div>

                <Button variant="medical" size="lg" className="w-full animate-glow">
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </Button>
              </form>
            </Card>
          </div>
        </div>

        {/* Quick Action Buttons */}
        <div className="grid md:grid-cols-3 gap-6">
          <Button variant="outline" size="lg" className="h-auto p-6 flex-col gap-3 group">
            <Calendar className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
            <div>
              <div className="font-semibold">Book Appointment</div>
              <div className="text-sm text-muted-foreground">Schedule your visit online</div>
            </div>
          </Button>

          <Button variant="outline" size="lg" className="h-auto p-6 flex-col gap-3 group">
            <Stethoscope className="w-8 h-8 text-accent group-hover:scale-110 transition-transform" />
            <div>
              <div className="font-semibold">Emergency Care</div>
              <div className="text-sm text-muted-foreground">24/7 urgent dental care</div>
            </div>
          </Button>

          <Button variant="outline" size="lg" className="h-auto p-6 flex-col gap-3 group">
            <MessageSquare className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
            <div>
              <div className="font-semibold">Live Chat</div>
              <div className="text-sm text-muted-foreground">Chat with our team now</div>
            </div>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Contact;