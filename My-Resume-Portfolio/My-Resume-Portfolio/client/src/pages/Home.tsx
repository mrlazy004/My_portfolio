import { motion } from "framer-motion";
import { Link as ScrollLink } from "react-scroll";
import { Mail, Phone, Linkedin, Github, Download, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectCard } from "@/components/ProjectCard";
import { ExperienceCard } from "@/components/ExperienceCard";
import { ContactForm } from "@/components/ContactForm";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const skills = {
    languages: ["Python", "JavaScript", "HTML5", "CSS3", "MySQL"],
    frameworks: ["Flask", "React", "Pandas", "NumPy", "Matplotlib", "Seaborn", "TensorFlow"],
    tools: ["Git & GitHub", "Linux", "Postman", "Pytest", "Selenium", "Power BI"],
    concepts: ["Data Structures", "OOP", "DBMS", "Machine Learning", "Operating Systems", "Computer Networks", "CI/CD"]
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/20">
      <Navbar />

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center relative px-4 pt-20">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
            }}
          >
            <motion.div variants={fadeInUp} className="mb-4">
              <Badge variant="outline" className="px-4 py-1.5 text-sm border-primary/30 text-primary bg-primary/5">
                Available for Work
              </Badge>
            </motion.div>

            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold font-display tracking-tight mb-6">
              Hello, I'm <br />
              <span className="text-gradient-primary">Beerappa K B</span>
            </motion.h1>

            <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              Computer Science & Engineering Graduate passionate about software development, data analytics, and building scalable solutions.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-wrap items-center justify-center gap-4 mb-12">
              <Button size="lg" className="h-12 px-8 text-base font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all" asChild>
                <ScrollLink to="contact" smooth={true} duration={500} offset={-50} className="cursor-pointer">
                  Contact Me
                </ScrollLink>
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8 text-base border-primary/20 hover:bg-primary/5">
                <Download className="mr-2 h-4 w-4" />
                Resume
              </Button>
            </motion.div>

            <motion.div variants={fadeInUp} className="flex items-center justify-center gap-6 text-muted-foreground">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors p-2 hover:bg-primary/10 rounded-full">
                <Github size={24} />
              </a>
              <a href="https://linkedin.com/in/beerappakb1" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors p-2 hover:bg-primary/10 rounded-full">
                <Linkedin size={24} />
              </a>
              <a href="mailto:beerappakbb05@gmail.com" className="hover:text-primary transition-colors p-2 hover:bg-primary/10 rounded-full">
                <Mail size={24} />
              </a>
              <a href="tel:+916362612931" className="hover:text-primary transition-colors p-2 hover:bg-primary/10 rounded-full">
                <Phone size={24} />
              </a>
            </motion.div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-muted-foreground/50"
        >
          <ChevronDown size={32} />
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-secondary/20">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading title="About Me" subtitle="Who I am" />
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000"></div>
              <div className="relative aspect-square rounded-xl bg-card border border-border flex items-center justify-center overflow-hidden">
                <img 
                  src="/images/profile.png" 
                  alt="Beerappa K B" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    target.parentElement!.innerHTML = `
                      <div class="text-center p-8">
                        <h3 class="text-4xl font-bold font-display text-primary/20 mb-2">BKB</h3>
                        <p class="text-muted-foreground/50 text-sm">Passionate Developer</p>
                      </div>
                    `;
                  }}
                />
              </div>
            </motion.div>

            <motion.div
               initial={{ opacity: 0, x: 50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold mb-4 text-foreground">
                Bachelor of Engineering in Computer Science
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                I am a recent Computer Science & Engineering graduate from JSS Science and Technology University, Mysore, with a CGPA of 7.60/10. 
                My academic journey has equipped me with a strong foundation in core computer science principles, including Data Structures, Algorithms, and System Design.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                I have a proactive mindset and exceptional problem-solving skills, which I've applied in various internships and projects ranging from Web Development to Machine Learning.
                I am deeply passionate about creating efficient software solutions and constantly learning new technologies.
              </p>

              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="p-4 bg-card rounded-lg border border-border/50">
                  <span className="block text-2xl font-bold text-primary mb-1">2025</span>
                  <span className="text-sm text-muted-foreground">Graduation Year</span>
                </div>
                <div className="p-4 bg-card rounded-lg border border-border/50">
                  <span className="block text-2xl font-bold text-primary mb-1">5+</span>
                  <span className="text-sm text-muted-foreground">Projects Completed</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <SectionHeading title="Work Experience" subtitle="My Career Journey" />
          
          <div className="space-y-12">
            <ExperienceCard 
              index={0}
              role="Data Analyst Intern"
              company="Internship Studio (iSTUDIO)"
              period="April 2025 – June 2025"
              type="Remote"
              description={[
                "Processed and standardized a dataset of over 100,000 rows from multiple regions to support weekly analytics.",
                "Designed smart Excel templates embedded with lookup functions and pivot logic, reducing reporting time by 40%.",
                "Developed and maintained Power BI dashboards to visualize revenue trends."
              ]}
            />
            <ExperienceCard 
              index={1}
              role="Web Developer Intern"
              company="OCTANET SERVICES PVT LTD"
              period="August 2024 – September 2024"
              type="Remote"
              description={[
                "Developed and deployed responsive web applications using Python, HTML, CSS, MySQL and JavaScript.",
                "Conducted testing and debugging to ensure 100% cross-platform compatibility.",
                "Integrated MySQL databases for efficient data storage and retrieval."
              ]}
            />
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-secondary/20">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading title="Technical Skills" subtitle="My Toolkit" />

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <span className="w-2 h-8 bg-primary rounded-full" />
                  Languages & Frameworks
                </h3>
                <div className="flex flex-wrap gap-3">
                  {skills.languages.map(skill => (
                    <Badge key={skill} className="px-3 py-1.5 text-sm bg-card hover:bg-primary/20 hover:text-primary transition-colors cursor-default border-border">
                      {skill}
                    </Badge>
                  ))}
                  {skills.frameworks.map(skill => (
                    <Badge key={skill} className="px-3 py-1.5 text-sm bg-card hover:bg-primary/20 hover:text-primary transition-colors cursor-default border-border">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <span className="w-2 h-8 bg-blue-500 rounded-full" />
                  Core Concepts
                </h3>
                <div className="flex flex-wrap gap-3">
                  {skills.concepts.map(skill => (
                    <Badge key={skill} variant="secondary" className="px-3 py-1.5 text-sm cursor-default">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <span className="w-2 h-8 bg-purple-500 rounded-full" />
                  Tools & Platforms
                </h3>
                <div className="flex flex-wrap gap-3">
                  {skills.tools.map(skill => (
                    <Badge key={skill} variant="outline" className="px-3 py-1.5 text-sm cursor-default bg-card">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="bg-card p-6 rounded-xl border border-border/50">
                <h3 className="text-xl font-semibold mb-4">Certifications</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-sm text-muted-foreground">
                    <div className="mt-1.5 min-w-[6px] h-1.5 rounded-full bg-green-500" />
                    <span>Full Stack Web Development Bootcamp – Udemy (2025)</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-muted-foreground">
                    <div className="mt-1.5 min-w-[6px] h-1.5 rounded-full bg-green-500" />
                    <span>Data Analysis With Python – IBM (2025)</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-muted-foreground">
                    <div className="mt-1.5 min-w-[6px] h-1.5 rounded-full bg-green-500" />
                    <span>SQL And Relational Databases – IBM (2025)</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-muted-foreground">
                    <div className="mt-1.5 min-w-[6px] h-1.5 rounded-full bg-green-500" />
                    <span>Data Analytics Job Simulation – Deloitte (2025)</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24">
        <div className="container mx-auto px-4 md:px-8">
          <SectionHeading title="Featured Projects" subtitle="What I've Built" />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProjectCard
              index={0}
              title="Synthetic Medical Data Generation using GANs"
              description="A machine learning project focusing on augmenting medical datasets. Collected and preprocessed 273 real medical images, expanding the dataset to 3,000 images via augmentation using GANs."
              tags={["Python", "TensorFlow", "GANs", "Matplotlib", "Pandas"]}
              metrics={["82% Accuracy: Brain Tumor", "80% Accuracy: Parkinson's", "77% Accuracy: Lung Cancer"]}
            />
            
            <ProjectCard
              index={1}
              title="Fingerprint Spoofing Detection"
              description="Built a full-stack ML system capable of 100+ predictions. Trained a Convolutional Neural Network (CNN) to classify fingerprints into 4 distinct categories to prevent spoofing."
              tags={["Python", "Flask", "OpenCV", "TensorFlow", "CNN", "MySQL"]}
              metrics={["Full-stack integration", "Real-time classification"]}
            />

            <ProjectCard
              index={2}
              title="Restaurant Management System"
              description="Designed a comprehensive web-based system enabling staff to manage tables and orders efficiently. Implemented a real-time tracking dashboard and an automated billing system."
              tags={["HTML", "CSS", "JavaScript", "Python", "MySQL"]}
              metrics={["Real-time tracking", "Automated billing", "Staff management"]}
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-secondary/20">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
          <SectionHeading title="Get In Touch" subtitle="Let's Work Together" className="text-center" />

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="col-span-1 space-y-6"
            >
              <div className="glass-card p-6 rounded-xl space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Phone</p>
                    <a href="tel:+916362612931" className="text-sm font-medium hover:text-primary transition-colors">+91-6362612931</a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">Email</p>
                    <a href="mailto:beerappakbb05@gmail.com" className="text-sm font-medium hover:text-primary transition-colors">beerappakbb05@gmail.com</a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Linkedin size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider">LinkedIn</p>
                    <a href="https://linkedin.com/in/beerappakb1" target="_blank" rel="noreferrer" className="text-sm font-medium hover:text-primary transition-colors">Connect with me</a>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="col-span-1 md:col-span-2"
            >
              <div className="glass-card p-8 rounded-xl">
                <h3 className="text-xl font-semibold mb-6">Send a Message</h3>
                <ContactForm />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-background border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground text-sm">
            © 2025 Beerappa K B. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
