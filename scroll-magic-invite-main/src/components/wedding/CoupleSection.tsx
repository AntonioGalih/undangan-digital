import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const CoupleSection = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-16 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-wedding-blue-light/10 to-background" />
      
      {/* Section title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="text-center mb-8 relative z-10"
      >
        <p className="font-script text-3xl text-wedding-gold mb-2">Bride & Groom</p>
        <h2 className="font-heading text-lg text-wedding-blue-dark">Assalamu'alaikum Wr. Wb.</h2>
      </motion.div>

      {/* Introduction text */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="font-body text-center text-muted-foreground text-xs mb-10 max-w-xs leading-relaxed relative z-10"
      >
        Dengan memohon rahmat dan ridho Allah Subhanahu Wa Ta'ala, 
        kami bermaksud menyelenggarakan pernikahan putra-putri kami:
      </motion.p>

      {/* Bride */}
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="text-center mb-6 relative z-10"
      >
        {/* Photo frame */}
        <div className="relative w-28 h-28 mx-auto mb-4">
          <div className="absolute inset-0 rounded-full border-2 border-wedding-gold animate-pulse-glow" />
          <div className="absolute inset-1 rounded-full border border-wedding-gold/50" />
          <div className="absolute inset-2 rounded-full bg-gradient-to-br from-wedding-cream to-wedding-cream-dark flex items-center justify-center overflow-hidden">
            <span className="font-script text-4xl text-wedding-gold">R</span>
          </div>
        </div>
        <h3 className="font-heading text-xl text-wedding-blue-dark font-semibold mb-1">
          Rhesi Amalia, S.Pd
        </h3>
        <p className="font-body text-xs text-muted-foreground mb-1">
          Putri pertama dari
        </p>
        <p className="font-body text-sm text-foreground font-medium">
          Bpk. H. Ahmad Sudrajat & Ibu Hj. Siti Rahayu
        </p>
      </motion.div>

      {/* Heart divider */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="relative z-10 my-4"
      >
        <div className="flex items-center gap-3">
          <div className="w-16 h-px bg-gradient-to-r from-transparent to-wedding-gold" />
          <div className="relative">
            <Heart className="w-8 h-8 text-wedding-gold fill-wedding-gold/20" />
            <Heart className="w-4 h-4 text-wedding-gold fill-wedding-gold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          </div>
          <div className="w-16 h-px bg-gradient-to-l from-transparent to-wedding-gold" />
        </div>
      </motion.div>

      {/* Groom */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="text-center mt-6 relative z-10"
      >
        {/* Photo frame */}
        <div className="relative w-28 h-28 mx-auto mb-4">
          <div className="absolute inset-0 rounded-full border-2 border-wedding-gold animate-pulse-glow" />
          <div className="absolute inset-1 rounded-full border border-wedding-gold/50" />
          <div className="absolute inset-2 rounded-full bg-gradient-to-br from-wedding-cream to-wedding-cream-dark flex items-center justify-center overflow-hidden">
            <span className="font-script text-4xl text-wedding-gold">R</span>
          </div>
        </div>
        <h3 className="font-heading text-xl text-wedding-blue-dark font-semibold mb-1">
          Rusdi Pratama, S.T
        </h3>
        <p className="font-body text-xs text-muted-foreground mb-1">
          Putra kedua dari
        </p>
        <p className="font-body text-sm text-foreground font-medium">
          Bpk. H. Hasan Basri & Ibu Hj. Aminah
        </p>
      </motion.div>
    </div>
  );
};

export default CoupleSection;
