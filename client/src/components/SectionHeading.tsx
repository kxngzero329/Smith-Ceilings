import { motion } from "framer-motion";

interface SectionHeadingProps {
  subtitle: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({ subtitle, title, description, align = "center" }: SectionHeadingProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`mb-12 ${align === "center" ? "text-center mx-auto max-w-3xl" : "text-left"}`}
    >
      <span className="text-primary font-bold text-sm tracking-widest uppercase mb-2 block">{subtitle}</span>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mb-6 leading-tight">
        {title}
      </h2>
      {description && (
        <p className="text-muted-foreground text-lg leading-relaxed">
          {description}
        </p>
      )}
      <div className={`h-1 w-20 bg-primary mt-6 rounded-full ${align === "center" ? "mx-auto" : ""}`} />
    </motion.div>
  );
}
