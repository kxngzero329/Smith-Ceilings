import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useProjects } from "@/hooks/use-smith-ceilings";
import { Loader2 } from "lucide-react";

export default function Projects() {
  const { data: projects, isLoading } = useProjects();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <div className="pt-32 pb-16 bg-card border-b border-white/5">
        <div className="container px-4 md:px-6 mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6">Our Portfolio</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A showcase of precision, durability, and design excellence.
            </p>
          </motion.div>
        </div>
      </div>

      <section className="py-20">
        <div className="container px-4 md:px-6 mx-auto">
          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <Loader2 className="w-8 h-8 text-primary animate-spin" />
            </div>
          ) : (
            <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
              {projects?.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="break-inside-avoid bg-card rounded-2xl overflow-hidden border border-white/5 group hover:border-primary/50 transition-colors"
                >
                  <div className="relative">
                    <img 
                      src={project.imageUrl} 
                      alt={project.title} 
                      className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="text-white font-bold border border-white/50 px-4 py-2 rounded-full backdrop-blur-sm">View Details</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="text-xs font-bold text-primary uppercase tracking-widest mb-2">{project.category}</div>
                    <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>
                    {project.beforeImageUrl && (
                      <div className="mt-4 pt-4 border-t border-white/5">
                        <span className="text-xs text-muted-foreground block mb-2">Before:</span>
                        <img src={project.beforeImageUrl} alt="Before renovation" className="h-16 w-24 object-cover rounded opacity-70 grayscale hover:grayscale-0 transition-all" />
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
