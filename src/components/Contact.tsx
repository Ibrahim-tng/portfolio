import { motion } from "framer-motion";
import { personalInfo } from "@/data/portfolio";
import { Mail, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <section className="py-24 px-6" id="contact">
      <div className="max-w-2xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-2"
        >
          <span className="text-primary">&gt;</span> Contact
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground mb-10"
        >
          Envie de collaborer ? N'hésitez pas à me contacter
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="space-y-4"
        >
          <a
            href={`mailto:${personalInfo.email}`}
            className="flex items-center justify-center gap-3 p-4 rounded-xl border border-border bg-card hover:border-primary hover:glow transition-all duration-300 group"
          >
            <Mail className="w-5 h-5 text-primary" />
            <span className="group-hover:text-primary transition-colors">{personalInfo.email}</span>
          </a>
          <div className="flex items-center justify-center gap-3 p-4 rounded-xl border border-border bg-card">
            <MapPin className="w-5 h-5 text-primary" />
            <span className="text-muted-foreground">{personalInfo.location}</span>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-xs text-muted-foreground font-mono"
        >
          © {new Date().getFullYear()} {personalInfo.name}. Tous droits réservés.
        </motion.p>
      </div>
    </section>
  );
};

export default Contact;
