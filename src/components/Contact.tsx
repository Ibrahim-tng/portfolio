import { motion } from "framer-motion";
import { personalInfo } from "@/data/portfolio";
import { Mail, MapPin, Phone, Send } from "lucide-react";

const Contact = () => {
  return (
    <section className="py-24 px-6 relative" id="contact">
      <div className="absolute inset-0 grid-bg opacity-30" />
      
      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-[0.3em] uppercase">Contact</span>
          <h2 className="text-4xl md:text-5xl font-black mt-2 text-gradient">
            Connectons-nous
          </h2>
          <p className="text-muted-foreground mt-4 max-w-md mx-auto">
            Intéressé par une collaboration ? N'hésitez pas à me contacter !
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-4">
          <motion.a
            href={`mailto:${personalInfo.email}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="futuristic-card p-6 text-center hover:border-primary/50 hover:glow transition-all duration-500 group"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Mail className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-bold mb-1">Email</h3>
            <p className="text-muted-foreground text-sm break-all">{personalInfo.email}</p>
          </motion.a>

          <motion.a
            href={`tel:${personalInfo.phone}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="futuristic-card p-6 text-center hover:border-primary/50 hover:glow transition-all duration-500 group"
          >
            <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Phone className="w-5 h-5 text-accent" />
            </div>
            <h3 className="font-bold mb-1">Téléphone</h3>
            <p className="text-muted-foreground text-sm">{personalInfo.phone}</p>
          </motion.a>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="futuristic-card p-6 text-center group"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-5 h-5 text-primary" />
            </div>
            <h3 className="font-bold mb-1">Localisation</h3>
            <p className="text-muted-foreground text-sm">{personalInfo.location}</p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-8 text-center"
        >
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-accent text-primary-foreground font-bold hover:opacity-90 transition-opacity glow"
          >
            <Send className="w-5 h-5" />
            Envoyer un message
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-20 text-center text-xs text-muted-foreground"
        >
          © {new Date().getFullYear()} {personalInfo.name}. Créé avec passion.
        </motion.p>
      </div>
    </section>
  );
};

export default Contact;
