import { motion } from "framer-motion";
import { projects } from "@/data/portfolio";
import { ExternalLink, Github, Sparkles } from "lucide-react";

const Projects = () => {
  return (
    <section className="py-24 px-6 relative" id="projects">
      <div className="absolute inset-0 grid-bg opacity-30" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-[0.3em] uppercase">Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-black mt-2 text-gradient">
            Projets
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group futuristic-card p-6 hover:border-primary/50 transition-all duration-500 hover:glow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                  <Sparkles className="w-5 h-5 text-primary" />
                </div>
                <div className="flex gap-2">
                  <a
                    href={project.link}
                    className="p-2 rounded-lg bg-secondary/50 hover:bg-primary/20 hover:text-primary transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <a
                    href={project.github}
                    className="p-2 rounded-lg bg-secondary/50 hover:bg-primary/20 hover:text-primary transition-all"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                </div>
              </div>
              
              <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20"
                  >
                    {tag}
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

export default Projects;
