import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const FooterSection = () => {
  return (
    <div className="py-16 px-6 bg-gradient-to-b from-background via-wedding-cream to-wedding-blue-light/20 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-1/4 w-24 h-24 border border-wedding-gold rounded-full" />
        <div className="absolute bottom-10 right-1/4 w-16 h-16 border border-wedding-gold rounded-full" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8 }}
        className="text-center relative z-10"
      >
        {/* Thank you message */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6"
        >
          <p className="font-script text-3xl text-wedding-gold mb-2">Terima Kasih</p>
          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-px bg-wedding-gold" />
            <span className="text-wedding-gold">✦</span>
            <div className="w-12 h-px bg-wedding-gold" />
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-body text-xs text-muted-foreground mb-6 max-w-xs mx-auto leading-relaxed"
        >
          Merupakan suatu kebahagiaan dan kehormatan bagi kami, apabila Bapak/Ibu/Saudara/i 
          berkenan hadir dan memberikan doa restu kepada kedua mempelai.
        </motion.p>

        {/* Closing */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-body text-xs text-muted-foreground mb-4"
        >
          Wassalamu'alaikum Warahmatullahi Wabarakatuh
        </motion.p>

        {/* Couple names */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mb-8"
        >
          <p className="font-heading text-lg text-wedding-blue-dark font-semibold">
            Kami yang berbahagia
          </p>
          <p className="font-script text-2xl text-wedding-gold mt-2">
            Rhesi & Rusdi
          </p>
        </motion.div>

        {/* Heart decoration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 1 }}
          className="flex justify-center items-center gap-1 text-wedding-gold mb-8"
        >
          <Heart size={12} fill="currentColor" className="animate-pulse" />
          <Heart size={16} fill="currentColor" className="animate-pulse" style={{ animationDelay: "0.2s" }} />
          <Heart size={20} fill="currentColor" className="animate-pulse" style={{ animationDelay: "0.4s" }} />
          <Heart size={16} fill="currentColor" className="animate-pulse" style={{ animationDelay: "0.6s" }} />
          <Heart size={12} fill="currentColor" className="animate-pulse" style={{ animationDelay: "0.8s" }} />
        </motion.div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-wedding-gold/30 to-transparent mb-6" />

        {/* Made with love */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="font-body text-[10px] text-muted-foreground"
        >
          Made with ❤️ using Lovable
        </motion.p>
      </motion.div>
    </div>
  );
};

export default FooterSection;
