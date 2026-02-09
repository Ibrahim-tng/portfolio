import { motion } from "framer-motion";
import { experiences } from "@/data/portfolio";
import { GraduationCap } from "lucide-react";

const Experience = () => {
  return (
    <section className="py-24 px-6 relative" id="experience">
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-[0.2em] uppercase">Parcours</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            Formation
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-accent/30 to-transparent" />
          
          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.role + exp.company}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="relative pl-20"
              >
                <div className="absolute left-[22px] top-6 w-[14px] h-[14px] rounded-full border-2 border-primary bg-background" />
                
                <div className="card-modern p-6">
                  <span className="badge-tech mb-3 inline-block">{exp.period}</span>
                  <h3 className="font-semibold text-lg mb-1">{exp.role}</h3>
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
