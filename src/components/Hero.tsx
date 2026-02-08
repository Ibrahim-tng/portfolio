import { motion } from "framer-motion";
import { personalInfo } from "@/data/portfolio";
import { ArrowDown, Github, Linkedin, Mail, MapPin } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      {/* Animated grid background */}
      <div className="absolute inset-0 grid-bg opacity-50" />
      
      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
      
      <div className="relative z-10 max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm mb-6"
        >
          <MapPin className="w-4 h-4 text-primary" />
          <span className="text-sm text-primary font-medium">{personalInfo.location}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black mb-4 tracking-tight"
        >
          <span className="text-gradient">{personalInfo.name}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-xl md:text-2xl lg:text-3xl text-foreground/80 mb-4 font-light tracking-wide"
        >
          {personalInfo.title}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-primary font-semibold text-sm md:text-base tracking-[0.3em] uppercase mb-8"
        >
          {personalInfo.subtitle}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed text-lg"
        >
          {personalInfo.bio}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="flex items-center justify-center gap-4"
        >
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-4 rounded-xl border border-border bg-card/50 backdrop-blur-sm hover:border-primary hover:glow transition-all duration-500"
          >
            <Github className="w-6 h-6 group-hover:text-primary transition-colors" />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-4 rounded-xl border border-border bg-card/50 backdrop-blur-sm hover:border-primary hover:glow transition-all duration-500"
          >
            <Linkedin className="w-6 h-6 group-hover:text-primary transition-colors" />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="group p-4 rounded-xl border border-border bg-card/50 backdrop-blur-sm hover:border-primary hover:glow transition-all duration-500"
          >
            <Mail className="w-6 h-6 group-hover:text-primary transition-colors" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <div className="p-2 rounded-full border border-primary/30 animate-pulse-glow">
            <ArrowDown className="w-5 h-5 text-primary animate-bounce" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
