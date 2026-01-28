import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Star, ShieldCheck, Clock, Award, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { useServices, useProjects } from "@/hooks/use-smith-ceilings";

export default function Home() {
  const { data: services } = useServices();
  const { data: projects } = useProjects();

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          {/* Unsplash: modern luxury ceiling interior low angle */}
          <img 
            src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=2070&auto=format&fit=crop" 
            alt="Luxury Ceiling Background" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
        </div>

        <div className="container relative z-10 px-4 md:px-6 pt-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-6">
              <Star className="w-3.5 h-3.5 fill-primary" />
              <span>Cape Town's Premier Ceiling Specialists</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-extrabold text-white mb-6 leading-tight tracking-tight">
              Crafting Overhead <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-200">Perfection</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              We transform residential and commercial spaces with premium suspended ceilings, bulkheads, and dry walling. Precision built. Designed to impress.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/contact">
                <Button size="lg" className="h-14 px-8 text-lg bg-primary hover:bg-primary/90 text-background font-bold shadow-xl shadow-primary/20 hover:scale-105 transition-all">
                  Get a Free Quote
                </Button>
              </Link>
              <Link href="/projects">
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg border-white/20 hover:bg-white/5 text-white hover:text-primary transition-all">
                  View Our Work
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground"
        >
          <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-primary rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* FEATURES / WHY US */}
      <section className="py-20 md:py-32 bg-card/50 relative">
        <div className="container px-4 md:px-6 mx-auto">
          <SectionHeading 
            subtitle="Why Choose SmithCeilings"
            title="Excellence in Every Detail"
            description="We don't just build ceilings; we engineer environments. Here's why leading architects and homeowners trust us."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                icon: ShieldCheck, 
                title: "Quality Guaranteed", 
                desc: "We use only premium materials and proven techniques. All our installations come with a workmanship warranty."
              },
              { 
                icon: Clock, 
                title: "On Time, Every Time", 
                desc: "We respect your schedule. Our team is known for efficient project management and meeting deadlines."
              },
              { 
                icon: Award, 
                title: "Master Craftsmanship", 
                desc: "Led by Salie Smith, our team brings decades of specialized experience to even the most complex designs."
              }
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-background border border-white/5 p-8 rounded-2xl hover:border-primary/50 transition-colors group"
              >
                <div className="bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-background transition-colors text-primary">
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="py-20 md:py-32">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <span className="text-primary font-bold text-sm tracking-widest uppercase mb-2 block">Our Expertise</span>
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-white leading-tight">
                Comprehensive Ceiling Solutions
              </h2>
            </div>
            <Link href="/services">
              <Button variant="ghost" className="text-primary hover:text-primary/80 hover:bg-transparent group p-0 text-lg">
                View All Services <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services?.slice(0, 4).map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-card border border-white/5 rounded-xl p-6 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="mb-4 text-primary">
                  {/* Icon rendered dynamically or fallback */}
                  <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center">
                     <CheckCircle2 className="w-6 h-6" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{service.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{service.description}</p>
                <ul className="space-y-2 mb-4">
                  {service.benefits.slice(0, 2).map((b, i) => (
                    <li key={i} className="flex items-center text-xs text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mr-2" />
                      {b}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS SHOWCASE */}
      <section className="py-20 bg-card border-y border-white/5">
        <div className="container px-4 md:px-6 mx-auto">
          <SectionHeading 
            subtitle="Our Portfolio"
            title="Recent Masterpieces"
            description="Browse through our gallery of completed residential and commercial projects."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects?.slice(0, 2).map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-2xl aspect-video cursor-pointer"
              >
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80" />
                <div className="absolute bottom-0 left-0 p-8 w-full">
                  <span className="text-primary text-xs font-bold tracking-widest uppercase mb-2 block">{project.category}</span>
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-muted-foreground line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/projects">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-background font-bold px-8">
                View Full Gallery
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 relative overflow-hidden">
        {/* Background texture */}
        <div className="absolute inset-0 bg-primary/5 opacity-50" />
        
        <div className="container px-4 md:px-6 mx-auto relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-heading font-extrabold text-white mb-6">
            Ready to Upgrade Your Space?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Get a professional quote today. No hidden fees, just honest pricing and superior quality.
          </p>
          <Link href="/contact">
            <Button size="lg" className="h-16 px-10 text-xl bg-primary hover:bg-primary/90 text-background font-bold shadow-2xl shadow-primary/25 animate-pulse hover:animate-none transform hover:scale-105 transition-all">
              Request Free Consultation
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
