import { motion } from "framer-motion";
import { experiences } from "@/data/portfolio";
import { GraduationCap } from "lucide-react";

const Experience = () => {
  return (
    <section className="py-24 px-6 relative" id="experience">
      <div className="absolute inset-0 grid-bg opacity-30" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-[0.3em] uppercase">Parcours</span>
          <h2 className="text-4xl md:text-5xl font-black mt-2 text-gradient">
            Formation
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-primary/20" />
          
          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.role + exp.company}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative pl-20"
              >
                {/* Timeline dot */}
                <div className="absolute left-5 top-6 w-7 h-7 rounded-full border-2 border-primary bg-background flex items-center justify-center animate-pulse-glow">
                  <GraduationCap className="w-3.5 h-3.5 text-primary" />
                </div>
                
                <div className="futuristic-card p-6">
                  <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-3">
                    {exp.period}
                  </span>
                  <h3 className="font-bold text-xl mb-1">{exp.role}</h3>
                  <p className="text-accent font-medium text-sm mb-3">{exp.company}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
