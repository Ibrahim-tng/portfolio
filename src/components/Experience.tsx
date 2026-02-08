import { motion } from "framer-motion";
import { experiences } from "@/data/portfolio";

const Experience = () => {
  return (
    <section className="py-24 px-6" id="experience">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-2"
        >
          <span className="text-primary">&gt;</span> Expérience
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground mb-12"
        >
          Mon parcours professionnel
        </motion.p>

        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.role + exp.company}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative pl-10"
              >
                <div className="absolute left-2.5 top-1.5 w-3 h-3 rounded-full border-2 border-primary bg-background" />
                <p className="text-xs font-mono text-primary mb-1">{exp.period}</p>
                <h3 className="font-bold font-mono text-lg">{exp.role}</h3>
                <p className="text-muted-foreground text-sm mb-1">{exp.company}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">{exp.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
