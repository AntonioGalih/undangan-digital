import { motion } from "framer-motion";
import { Mail, ChevronDown } from "lucide-react";

interface CoverSectionProps {
  guestName: string;
  onOpenInvitation: () => void;
  isOpen?: boolean;
}

const CoverSection = ({ guestName, onOpenInvitation, isOpen = false }: CoverSectionProps) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative px-6 py-12">
      {/* Top decorative border */}
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="absolute top-8 left-6 right-6 h-px bg-gradient-to-r from-transparent via-wedding-gold to-transparent"
      />

      {/* Decorative ornament */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="text-wedding-gold text-4xl mb-6"
      >
        ✧
      </motion.div>

      {/* The Wedding of text */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="font-script text-4xl text-wedding-gold mb-3 drop-shadow-sm"
      >
        The Wedding of
      </motion.p>

      {/* Couple names */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="text-center mb-4"
      >
        <h1 className="font-heading text-3xl font-bold text-wedding-blue-dark tracking-wide">
          RHESI
        </h1>
        <span className="font-script text-3xl text-wedding-gold mx-2">&</span>
        <h1 className="font-heading text-3xl font-bold text-wedding-blue-dark tracking-wide">
          RUSDI
        </h1>
      </motion.div>

      {/* Wedding date */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="flex items-center gap-3 mb-16"
      >
        <div className="w-8 h-px bg-wedding-gold" />
        <p className="font-body text-wedding-blue text-sm tracking-[0.3em]">
          14 • 12 • 2025
        </p>
        <div className="w-8 h-px bg-wedding-gold" />
      </motion.div>

      {/* Guest invitation card */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, delay: 1.1 }}
        className="text-center mb-6 bg-background/60 backdrop-blur-sm rounded-2xl px-8 py-6 border border-wedding-gold/30"
      >
        <p className="font-body text-muted-foreground text-xs mb-2 tracking-wider uppercase">
          Kepada Yth.
        </p>
        <p className="font-heading text-xl text-foreground font-medium">
          Bapak/Ibu/Saudara/i
        </p>
        <p className="font-heading text-2xl text-wedding-blue-dark font-semibold mt-1">
          {guestName}
        </p>
        <p className="font-body text-muted-foreground text-xs mt-3 italic">
          di Tempat
        </p>
      </motion.div>

      {/* Open invitation button */}
      {!isOpen && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          whileHover={{ scale: 1.05, boxShadow: "0 0 30px hsla(43, 65%, 55%, 0.5)" }}
          whileTap={{ scale: 0.95 }}
          onClick={onOpenInvitation}
          className="flex items-center gap-3 px-8 py-3.5 bg-gradient-to-r from-wedding-blue to-wedding-blue/90 text-primary-foreground rounded-full font-body text-sm tracking-wider shadow-elegant animate-pulse-glow transition-all duration-300 border border-wedding-gold/30"
        >
          <Mail size={18} />
          BUKA UNDANGAN
        </motion.button>
      )}

      {/* Scroll indicator - only show when opened */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col items-center text-muted-foreground mt-4"
        >
          <span className="text-xs mb-2 tracking-wider">Scroll ke bawah</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown size={24} className="text-wedding-gold" />
          </motion.div>
        </motion.div>
      )}

      {/* Bottom decorative border */}
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-6 right-6 h-px bg-gradient-to-r from-transparent via-wedding-gold to-transparent"
      />
    </div>
  );
};

export default CoverSection;
