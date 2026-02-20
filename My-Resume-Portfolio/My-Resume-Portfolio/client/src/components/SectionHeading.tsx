import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export function SectionHeading({ title, subtitle, className = "" }: SectionHeadingProps) {
  return (
    <div className={`mb-12 md:mb-16 ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold font-display tracking-tight mb-4">
          <span className="text-gradient-primary">{title}</span>
        </h2>
        {subtitle && (
          <div className="h-1 w-20 bg-primary rounded-full opacity-50" />
        )}
      </motion.div>
    </div>
  );
}
