import { motion } from "framer-motion";
import { Camera } from "lucide-react";

const GallerySection = () => {
  const photos = [
    { id: 1, label: "Prewedding 1" },
    { id: 2, label: "Prewedding 2" },
    { id: 3, label: "Prewedding 3" },
    { id: 4, label: "Prewedding 4" },
    { id: 5, label: "Prewedding 5" },
    { id: 6, label: "Prewedding 6" },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-16 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-wedding-blue-light/5 to-background" />

      {/* Section title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="text-center mb-8 relative z-10"
      >
        <div className="flex items-center justify-center gap-2 mb-2">
          <Camera size={20} className="text-wedding-gold" />
          <p className="font-script text-3xl text-wedding-gold">Our Gallery</p>
        </div>
        <h2 className="font-heading text-lg text-wedding-blue-dark">Momen Kebersamaan Kami</h2>
      </motion.div>

      {/* Photo grid */}
      <div className="grid grid-cols-2 gap-3 w-full max-w-sm relative z-10">
        {photos.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.8, rotate: index % 2 === 0 ? -5 : 5 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
            whileHover={{ scale: 1.05, rotate: index % 2 === 0 ? 2 : -2, zIndex: 10 }}
            className={`${
              index === 0 || index === 5 ? "col-span-2 aspect-video" : "aspect-square"
            } bg-gradient-to-br from-wedding-cream to-wedding-cream-dark rounded-xl border border-wedding-gold/20 flex items-center justify-center overflow-hidden cursor-pointer shadow-card relative group`}
          >
            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-wedding-blue/0 group-hover:bg-wedding-blue/10 transition-colors duration-300" />
            
            {/* Placeholder content */}
            <div className="text-center relative z-10">
              <span className="font-script text-xl text-wedding-gold/60">{photo.label}</span>
            </div>
            
            {/* Corner decoration */}
            <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-wedding-gold/30 rounded-tl-lg" />
            <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-wedding-gold/30 rounded-br-lg" />
          </motion.div>
        ))}
      </div>

      {/* Caption */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="font-body text-xs text-muted-foreground text-center mt-8 max-w-xs italic relative z-10"
      >
        "Setiap momen bersamamu adalah cerita indah yang akan selalu kami kenang selamanya"
      </motion.p>
    </div>
  );
};

export default GallerySection;
