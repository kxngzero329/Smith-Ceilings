import { Link } from "wouter";
import { Hammer, Facebook, Instagram, Twitter, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-white/5 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group cursor-pointer">
              <div className="bg-primary p-2 rounded-lg">
                <Hammer className="h-5 w-5 text-background" />
              </div>
              <span className="font-heading font-bold text-xl text-white">SMITH<span className="text-primary">CEILINGS</span></span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Premium ceiling solutions for residential and commercial properties. 
              Quality craftsmanship that stands the test of time.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/services" className="text-muted-foreground hover:text-primary text-sm">Our Services</Link></li>
              <li><Link href="/projects" className="text-muted-foreground hover:text-primary text-sm">Project Gallery</Link></li>
              <li><Link href="/about" className="text-muted-foreground hover:text-primary text-sm">About Us</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary text-sm">Get a Quote</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold mb-4">Services</h3>
            <ul className="space-y-2">
              <li className="text-muted-foreground text-sm">Suspended Ceilings</li>
              <li className="text-muted-foreground text-sm">PVC Installations</li>
              <li className="text-muted-foreground text-sm">Drywall Partitioning</li>
              <li className="text-muted-foreground text-sm">Custom Bulkheads</li>
              <li className="text-muted-foreground text-sm">Acoustic Solutions</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold mb-4">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-muted-foreground text-sm">123 Construction Ave,<br />Cape Town, 8001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span className="text-muted-foreground text-sm">+27 82 123 4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span className="text-muted-foreground text-sm">info@smithceilings.co.za</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} SmithCeilings. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
