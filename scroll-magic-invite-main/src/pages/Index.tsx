import { useState } from "react";
import { motion } from "framer-motion";
import PhoneMockup from "@/components/wedding/PhoneMockup";
import weddingBgDesktop from "@/assets/wedding-bg-desktop.png";

const Index = () => {
  const [isInvitationOpen, setIsInvitationOpen] = useState(false);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Desktop background */}
      <div
        className="hidden lg:block fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${weddingBgDesktop})` }}
      />

      {/* Gradient overlay for better text readability */}
      <div className="hidden lg:block fixed inset-0 bg-gradient-to-r from-background/70 via-background/30 to-background/50" />

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex flex-col lg:flex-row items-center justify-center lg:justify-between p-0 lg:px-16 lg:py-12 gap-0 lg:gap-8">

        {/* Left side - Desktop text (hidden on mobile) */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="hidden lg:flex flex-col items-start justify-center flex-1 max-w-xl"
        >
          {/* Decorative ornament */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-wedding-gold text-5xl mb-4"
          >
            ❦
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="font-script text-5xl text-wedding-gold mb-4"
          >
            The Wedding of
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="font-heading text-6xl font-bold text-wedding-blue-dark mb-4"
          >
            RHESI & RUSDI
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="font-body text-xl text-wedding-gold tracking-widest"
          >
            Minggu, 14 Desember 2025
          </motion.p>

          {/* Decorative line */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="w-48 h-0.5 bg-gradient-gold mt-8 origin-left"
          />
        </motion.div>

        {/* Right side - Phone mockup */}
        <div className="w-full lg:w-auto flex items-center justify-center lg:justify-end flex-1">
          <PhoneMockup
            isOpen={isInvitationOpen}
            onOpen={() => setIsInvitationOpen(true)}
          />
        </div>
      </div>

      {/* Audio player - optional background music */}
      <audio id="wedding-music" loop>
        <source src="" type="audio/mpeg" />
      </audio>
    </div>
  );
};

export default Index;
