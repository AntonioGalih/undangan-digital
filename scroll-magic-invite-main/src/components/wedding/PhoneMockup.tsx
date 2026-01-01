import { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CoverSection from "./CoverSection";
import QuoteSection from "./QuoteSection";
import CoupleSection from "./CoupleSection";
import EventSection from "./EventSection";
import GallerySection from "./GallerySection";
import RSVPSection from "./RSVPSection";
import GiftSection from "./GiftSection";
import FooterSection from "./FooterSection";
import weddingBgMobile from "@/assets/wedding-bg-mobile.png";

interface PhoneMockupProps {
  isOpen: boolean;
  onOpen: () => void;
}

const PhoneMockup = ({ isOpen, onOpen }: PhoneMockupProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && scrollRef.current && contentRef.current) {
      // Scroll to the content section
      setTimeout(() => {
        const coverHeight = scrollRef.current?.clientHeight || 0;
        scrollRef.current?.scrollTo({
          top: coverHeight,
          behavior: "smooth",
        });
      }, 100);
    }
  }, [isOpen]);

  const handleOpenInvitation = () => {
    onOpen();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.5 }}
      className="w-full h-screen lg:w-[320px] lg:h-[650px] flex-shrink-0 relative lg:phone-mockup"
      style={{
        boxShadow: window.innerWidth >= 1024
          ? '0 25px 50px -12px rgba(0, 0, 0, 0.5), inset 0 1px 1px rgba(255, 255, 255, 0.1), 20px 0 60px -10px rgba(0, 0, 0, 0.4)'
          : 'none'
      }}
    >
      {/* Phone frame glow effect - only on desktop */}
      <div className="hidden lg:block absolute inset-0 rounded-[2.5rem] bg-wedding-gold/20 blur-xl -z-10" />

      {/* Additional right shadow for depth - only on desktop */}
      <div className="hidden lg:block absolute -right-8 top-0 bottom-0 w-16 bg-gradient-to-r from-black/30 via-black/10 to-transparent blur-2xl pointer-events-none -z-20" />

      {/* Phone screen - full screen on mobile, mockup on desktop */}
      <div className="w-full h-full relative lg:phone-screen">
        {/* Phone notch - only on desktop */}
        <div className="hidden lg:block phone-notch" />

        {/* Scrollable content */}
        <div
          ref={scrollRef}
          className={`w-full h-full scroll-smooth custom-scrollbar ${isOpen ? "overflow-y-auto" : "overflow-hidden"
            }`}
        >
          {/* Cover Section with background */}
          <div
            className="relative"
            style={{
              minHeight: "100%",
              backgroundImage: `url(${weddingBgMobile})`,
              backgroundSize: "cover",
              backgroundPosition: "center top",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/30 to-background/60" />
            <div className="relative z-10">
              <CoverSection
                guestName="Ja'far"
                onOpenInvitation={handleOpenInvitation}
                isOpen={isOpen}
              />
            </div>
          </div>

          {/* Content sections - always rendered but positioned after cover */}
          <div ref={contentRef} className="bg-background">
            <QuoteSection />
            <CoupleSection />
            <EventSection />
            <GallerySection />
            <RSVPSection />
            <GiftSection />
            <FooterSection />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default PhoneMockup;
