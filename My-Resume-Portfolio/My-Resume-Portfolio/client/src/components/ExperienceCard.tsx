import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Calendar, Building2 } from "lucide-react";

interface ExperienceCardProps {
  role: string;
  company: string;
  period: string;
  description: string[];
  type?: string;
  index: number;
}

export function ExperienceCard({ role, company, period, description, type, index }: ExperienceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative pl-8 md:pl-0"
    >
      <div className="hidden md:block absolute left-[50%] top-0 w-px h-full bg-border -translate-x-1/2" />
      <div className={`hidden md:flex absolute left-[50%] top-0 w-4 h-4 rounded-full border-2 border-primary bg-background -translate-x-1/2 z-10 ${index === 0 ? 'bg-primary' : ''}`} />
      
      <div className={`md:flex items-start justify-between gap-12 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
        <div className="md:w-1/2 mb-2 md:mb-0" /> {/* Spacer */}
        
        <div className="md:w-1/2 relative">
           {/* Mobile Timeline dot and line */}
          <div className="md:hidden absolute -left-[29px] top-1.5 w-3 h-3 rounded-full border-2 border-primary bg-background z-10" />
          <div className="md:hidden absolute -left-[24px] top-0 w-px h-full bg-border" />

          <div className="glass-card p-6 rounded-xl hover:bg-card/80 transition-colors">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <h3 className="text-xl font-bold text-foreground">{role}</h3>
              {type && <Badge variant="outline" className="text-xs border-primary/20 text-primary">{type}</Badge>}
            </div>
            
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Building2 size={14} />
                <span>{company}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar size={14} />
                <span>{period}</span>
              </div>
            </div>

            <ul className="space-y-2">
              {description.map((item, i) => (
                <li key={i} className="text-muted-foreground text-sm flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
