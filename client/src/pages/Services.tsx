import { motion } from "framer-motion";
import { CheckCircle2, Ruler, LayoutGrid, Wrench, Shield, Zap } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { useServices } from "@/hooks/use-smith-ceilings";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function Services() {
  const { data: services, isLoading } = useServices();

  const iconMap: Record<string, any> = {
    "Ruler": Ruler,
    "LayoutGrid": LayoutGrid,
    "Wrench": Wrench,
    "Shield": Shield,
    "Zap": Zap,
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      {/* Header */}
      <div className="pt-32 pb-16 bg-card border-b border-white/5">
        <div className="container px-4 md:px-6 mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6">Our Services</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Professional ceiling and partitioning solutions tailored to your specific architectural needs.
            </p>
          </motion.div>
        </div>
      </div>

      <section className="py-20">
        <div className="container px-4 md:px-6 mx-auto">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-96 bg-card animate-pulse rounded-2xl" />
              ))}
            </div>
          ) : (
            <div className="space-y-24">
              {services?.map((service, idx) => {
                const Icon = iconMap[service.icon] || LayoutGrid;
                const isEven = idx % 2 === 0;

                return (
                  <motion.div 
                    key={service.id}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}
                  >
                    {/* Image/Visual Side */}
                    <div className="w-full md:w-1/2">
                      <div className="relative aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden bg-card border border-white/5 p-1 group hover:border-primary/50 transition-colors">
                        <div className="absolute inset-0 bg-gradient-to-br from-card to-background z-0" />
                        <div className="relative z-10 h-full w-full bg-card rounded-xl flex items-center justify-center overflow-hidden">
                           {/* Using Unsplash placeholder based on service title */}
                           <img 
                            src={`https://source.unsplash.com/800x600/?ceiling,construction,${service.title.split(' ')[0]}`}
                            alt={service.title}
                            className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
                            onError={(e) => {
                              // Fallback if unsplash source is flaky
                              (e.target as HTMLImageElement).style.display = 'none';
                            }}
                           />
                           {/* Icon Overlay */}
                           <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px]">
                              <Icon className="w-24 h-24 text-primary opacity-80" strokeWidth={1} />
                           </div>
                        </div>
                      </div>
                    </div>

                    {/* Content Side */}
                    <div className="w-full md:w-1/2">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-primary/10 rounded-lg text-primary">
                          <Icon className="w-6 h-6" />
                        </div>
                        <h2 className="text-3xl font-heading font-bold text-white">{service.title}</h2>
                      </div>
                      
                      <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                        {service.description}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                        {service.benefits.map((benefit, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                            <span className="text-sm text-gray-300">{benefit}</span>
                          </div>
                        ))}
                      </div>

                      <Link href="/contact">
                        <Button className="bg-white/5 hover:bg-primary hover:text-background text-white border border-white/10 transition-all font-semibold">
                          Request {service.title} Quote
                        </Button>
                      </Link>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-16 bg-primary text-background">
        <div className="container px-4 md:px-6 mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h2 className="text-2xl font-bold font-heading mb-2">Unsure what you need?</h2>
            <p className="text-background/80 font-medium">Talk to our experts for a free consultation and site assessment.</p>
          </div>
          <Link href="/contact">
            <Button size="lg" className="bg-background text-primary hover:bg-white font-bold shadow-xl">
              Contact Us Today
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
