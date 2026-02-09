import { motion } from "framer-motion";
import { projects } from "@/data/portfolio";
import { ExternalLink, Github, Folder } from "lucide-react";

const Projects = () => {
  return (
    <section className="py-24 px-6 relative" id="projects">
      <div className="absolute inset-0 grid-dots opacity-50" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-[0.2em] uppercase">Portfolio</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            Projets
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="card-modern p-6 flex flex-col"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-2.5 rounded-lg bg-primary/10">
                  <Folder className="w-5 h-5 text-primary" />
                </div>
                <div className="flex gap-2">
                  <a href={project.link}
                    className="p-2 rounded-lg hover:bg-primary/10 hover:text-primary transition-all">
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <a href={project.github}
                    className="p-2 rounded-lg hover:bg-primary/10 hover:text-primary transition-all">
                    <Github className="w-4 h-4" />
                  </a>
                </div>
              </div>
              
              <h3 className="font-semibold text-lg mb-2">{project.title}</h3>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed flex-grow">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="badge-tech">{tag}</span>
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
