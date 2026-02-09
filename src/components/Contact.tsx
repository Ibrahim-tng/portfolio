import { motion } from "framer-motion";
import { personalInfo, languages } from "@/data/portfolio";
import { Mail, MapPin, Phone, Send, Github, Linkedin } from "lucide-react";

const Contact = () => {
  return (
    <section className="py-24 px-6 relative" id="contact">
      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-[0.2em] uppercase">Contact</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">
            Connectons-nous
          </h2>
          <p className="text-muted-foreground mt-4 max-w-md mx-auto">
            Intéressé par une collaboration ? N'hésitez pas à me contacter !
          </p>
        </motion.div>

        {/* Languages */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="card-modern p-6 mb-8"
        >
          <h3 className="font-semibold mb-4">Langues</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {languages.map((lang) => (
              <div key={lang.name} className="text-center">
                <div className="text-sm font-medium mb-1">{lang.name}</div>
                <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${lang.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                  />
                </div>
                <div className="text-xs text-muted-foreground mt-1">{lang.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Contact cards */}
        <div className="grid md:grid-cols-3 gap-4">
          <motion.a
            href={`mailto:${personalInfo.email}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="card-modern p-6 text-center group"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
              <Mail className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-semibold text-sm mb-1">Email</h3>
            <p className="text-muted-foreground text-xs break-all">{personalInfo.email}</p>
          </motion.a>

          <motion.a
            href={`tel:${personalInfo.phone}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="card-modern p-6 text-center group"
          >
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
              <Phone className="w-5 h-5 text-accent" />
            </div>
            <h3 className="font-semibold text-sm mb-1">Téléphone</h3>
            <p className="text-muted-foreground text-xs">{personalInfo.phone}</p>
          </motion.a>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="card-modern p-6 text-center"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
              <MapPin className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-semibold text-sm mb-1">Localisation</h3>
            <p className="text-muted-foreground text-xs">{personalInfo.location}</p>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-8 text-center"
        >
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity glow-green"
          >
            <Send className="w-5 h-5" />
            Envoyer un message
          </a>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-20 text-center space-y-2"
        >
          <p className="text-sm font-mono text-primary font-medium">{personalInfo.signature}</p>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {personalInfo.name}. Imaginer. Coder. Impacter.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
