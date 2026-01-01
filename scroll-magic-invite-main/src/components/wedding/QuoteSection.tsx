import { motion } from "framer-motion";

const QuoteSection = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-16 bg-gradient-to-b from-background via-wedding-cream to-background relative overflow-hidden">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 border border-wedding-gold rounded-full" />
        <div className="absolute bottom-20 right-10 w-24 h-24 border border-wedding-gold rounded-full" />
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-wedding-gold rounded-full" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="max-w-sm text-center relative z-10"
      >
        {/* Decorative top */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <div className="w-12 h-px bg-wedding-gold" />
          <span className="text-wedding-gold text-2xl">❀</span>
          <div className="w-12 h-px bg-wedding-gold" />
        </motion.div>

        {/* Bismillah */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-8"
        >
          <p className="font-heading text-3xl text-wedding-blue-dark mb-2 leading-relaxed" style={{ fontFamily: "'Amiri', serif" }}>
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
          <p className="font-body text-xs text-muted-foreground tracking-wider">
            Dengan menyebut nama Allah Yang Maha Pengasih lagi Maha Penyayang
          </p>
        </motion.div>

        {/* Quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative px-4"
        >
          <span className="absolute -top-4 -left-2 text-4xl text-wedding-gold/30 font-serif">"</span>
          <p className="font-body text-muted-foreground leading-relaxed text-sm">
            Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu 
            pasangan hidup dari jenismu sendiri, supaya kamu cenderung dan merasa 
            tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.
          </p>
          <span className="absolute -bottom-6 -right-2 text-4xl text-wedding-gold/30 font-serif">"</span>
        </motion.blockquote>

        {/* Source */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-10"
        >
          <p className="font-heading text-sm text-wedding-gold font-medium tracking-wider">
            QS. Ar-Rum: 21
          </p>
        </motion.div>

        {/* Decorative bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex items-center justify-center gap-4 mt-8"
        >
          <div className="w-12 h-px bg-wedding-gold" />
          <span className="text-wedding-gold text-2xl">❀</span>
          <div className="w-12 h-px bg-wedding-gold" />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default QuoteSection;
