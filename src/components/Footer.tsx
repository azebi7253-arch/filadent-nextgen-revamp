import { Button } from "@/components/ui/button";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Facebook, 
  Instagram, 
  Twitter, 
  Clock,
  Shield,
  Heart
} from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { name: "About Us", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
    { name: "Emergency Care", href: "#emergency" },
  ];

  const services = [
    "Cosmetic Dentistry",
    "Preventive Care", 
    "Emergency Dentistry",
    "Oral Surgery",
    "Orthodontics",
    "Pediatric Dentistry"
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-white">Filadent</h3>
              <p className="text-white/80 leading-relaxed">
                Pakistan's premier dental care provider, committed to delivering exceptional 
                oral healthcare with advanced technology and compassionate service since 2004.
              </p>
            </div>
            
            <div className="flex items-center gap-3 text-primary-glow">
              <Shield className="w-5 h-5" />
              <span className="text-sm">Licensed & Certified</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href} 
                    className="text-white/80 hover:text-white transition-colors hover:underline"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-white/80 text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Contact Information</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary-glow mt-1 flex-shrink-0" />
                <div className="text-white/80 text-sm">
                  <p>123 Medical Center Road</p>
                  <p>Gulberg III, Lahore, Punjab</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary-glow" />
                <span className="text-white/80 text-sm">+92-XXX-XXXXXXX</span>
              </div>
              
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary-glow" />
                <span className="text-white/80 text-sm">info@filadent.com.pk</span>
              </div>

              <div className="flex items-center gap-3 text-primary-glow">
                <Clock className="w-5 h-5" />
                <span className="text-sm font-semibold">24/7 Emergency Care</span>
              </div>
            </div>
          </div>
        </div>

        {/* Emergency Contact Banner */}
        <div className="mt-12 p-6 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h5 className="font-semibold text-white">Dental Emergency?</h5>
                <p className="text-white/80 text-sm">Call us now for immediate assistance</p>
              </div>
            </div>
            <Button variant="glass" size="lg" className="whitespace-nowrap">
              Call Emergency Line
            </Button>
          </div>
        </div>

        {/* Social Links */}
        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-6 pt-8 border-t border-white/20">
          <div className="flex items-center gap-6">
            <button className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
              <Facebook className="w-5 h-5 text-white" />
            </button>
            <button className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
              <Instagram className="w-5 h-5 text-white" />
            </button>
            <button className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
              <Twitter className="w-5 h-5 text-white" />
            </button>
          </div>

          <div className="flex items-center gap-2 text-primary-glow">
            <Heart className="w-4 h-4" />
            <span className="text-sm">Caring for smiles since 2004</span>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20 bg-primary-foreground/5">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/60">
            <p>&copy; 2024 Filadent. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;