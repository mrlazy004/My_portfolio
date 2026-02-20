import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  links?: {
    demo?: string;
    github?: string;
  };
  metrics?: string[];
  index: number;
}

export function ProjectCard({ title, description, tags, links, metrics, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card className="h-full glass-card hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 flex flex-col">
        <CardHeader>
          <div className="flex justify-between items-start mb-2">
            <CardTitle className="text-xl md:text-2xl font-bold text-foreground">
              {title}
            </CardTitle>
            <div className="flex gap-2">
              {links?.github && (
                <a href={links.github} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                  <Github size={20} />
                </a>
              )}
              {links?.demo && (
                <a href={links.demo} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                  <ExternalLink size={20} />
                </a>
              )}
            </div>
          </div>
          <CardDescription className="text-base text-muted-foreground line-clamp-3">
            {description}
          </CardDescription>
        </CardHeader>
        <CardContent className="mt-auto">
          {metrics && metrics.length > 0 && (
             <div className="mb-4 space-y-1">
               <p className="text-sm font-semibold text-primary">Key Achievements:</p>
               <ul className="list-disc list-inside text-sm text-muted-foreground/90">
                 {metrics.map((metric, i) => (
                   <li key={i}>{metric}</li>
                 ))}
               </ul>
             </div>
          )}
          <div className="flex flex-wrap gap-2 mt-4">
            {tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="bg-secondary/50 text-secondary-foreground hover:bg-secondary border-0">
                {tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
