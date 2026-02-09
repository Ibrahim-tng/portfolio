import { motion } from "framer-motion";
import { skillCategories } from "@/data/portfolio";
import { Code, Brain, Shield, Wrench } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Code: <Code className="w-5 h-5" />,
  Brain: <Brain className="w-5 h-5" />,
  Shield: <Shield className="w-5 h-5" />,
  Wrench: <Wrench className="w-5 h-5" />,
};

const Skills = () => {
  return (
    <section className="py-24 px-6 relative" id="skills">
      <div className="absolute inset-0 grid-dots opacity-50" />
      
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-[0.2em] uppercase">Expertise</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            Compétences
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card-modern p-6"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                  {iconMap[cat.icon]}
                </div>
                <h3 className="font-semibold text-lg">{cat.category}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span key={skill} className="badge-tech">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
