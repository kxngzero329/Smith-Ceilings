import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { Hammer, Users, Heart } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="container px-4 md:px-6 mx-auto relative z-10">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <motion.div 
              className="w-full md:w-1/2"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block px-3 py-1 bg-primary/10 rounded-full text-primary text-sm font-semibold mb-6">
                Established 2010
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6 leading-tight">
                Built on Trust. <br />
                Driven by Quality.
              </h1>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  SmithCeilings started with a simple mission: to bring premium, reliable ceiling solutions to the Cape Town market without the corporate runaround.
                </p>
                <p>
                  Founded by <strong className="text-white">Salie Smith</strong>, a veteran in the construction industry, we've grown from a small team of artisans to a leading specialist contractor.
                </p>
                <p>
                  "We don't do shortcuts. In this industry, your reputation is built on what you leave behind. We leave behind perfection." — <em className="text-primary">Salie Smith</em>
                </p>
              </div>
            </motion.div>

            <motion.div 
              className="w-full md:w-1/2 relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                {/* Unsplash: Man in construction gear reviewing plans */}
                <img 
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2070&auto=format&fit=crop" 
                  alt="Construction Foreman" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                <div className="absolute bottom-8 left-8">
                  <p className="text-white font-bold text-xl">Salie Smith</p>
                  <p className="text-primary text-sm">Founder & Lead Contractor</p>
                </div>
              </div>
              
              {/* Floating stats card */}
              <div className="absolute -bottom-6 -right-6 bg-card p-6 rounded-xl border border-white/10 shadow-xl hidden md:block">
                <div className="flex items-center gap-4 mb-2">
                  <div className="bg-primary rounded-full p-2">
                    <Heart className="w-5 h-5 text-background" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white">500+</div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider">Projects Completed</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-card/50">
        <div className="container px-4 md:px-6 mx-auto">
          <SectionHeading subtitle="Our Values" title="The Smith Standard" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-8 rounded-2xl bg-background border border-white/5 hover:border-primary/30 transition-all">
              <Hammer className="w-10 h-10 text-primary mx-auto mb-6" />
              <h3 className="text-xl font-bold text-white mb-4">Precision</h3>
              <p className="text-muted-foreground">Every joint, every corner, and every line is measured to the millimeter.</p>
            </div>
            <div className="p-8 rounded-2xl bg-background border border-white/5 hover:border-primary/30 transition-all">
              <Users className="w-10 h-10 text-primary mx-auto mb-6" />
              <h3 className="text-xl font-bold text-white mb-4">Transparency</h3>
              <p className="text-muted-foreground">Clear quotes. Honest timelines. Constant communication. No surprises.</p>
            </div>
            <div className="p-8 rounded-2xl bg-background border border-white/5 hover:border-primary/30 transition-all">
              <Shield className="w-10 h-10 text-primary mx-auto mb-6" />
              <h3 className="text-xl font-bold text-white mb-4">Integrity</h3>
              <p className="text-muted-foreground">We use the materials we quote for. We don't cut costs on safety or durability.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
