import { motion } from "framer-motion";
import { Calendar, Clock, MapPin } from "lucide-react";

const EventSection = () => {

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-16 bg-gradient-to-b from-background via-wedding-cream to-background">
      {/* Section title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="text-center mb-10"
      >
        <p className="font-script text-3xl text-wedding-gold mb-2">Save The Date</p>
        <h2 className="font-heading text-lg text-wedding-blue-dark">Waktu & Tempat Acara</h2>
      </motion.div>

      {/* Akad Nikah Card */}
      <motion.div
        initial={{ opacity: 0, y: 30, rotateX: 10 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="w-full max-w-sm bg-card/80 backdrop-blur-sm rounded-2xl p-5 mb-4 shadow-card border border-wedding-gold/20 relative overflow-hidden"
      >
        {/* Decorative corner */}
        <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-wedding-gold/10 to-transparent" />
        
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-wedding-blue/10 flex items-center justify-center">
            <span className="text-wedding-gold text-lg">💍</span>
          </div>
          <h3 className="font-heading text-lg text-wedding-blue-dark font-semibold">
            Akad Nikah
          </h3>
        </div>
        
        <div className="space-y-2.5 pl-2">
          <div className="flex items-center gap-3 text-muted-foreground">
            <Calendar size={16} className="text-wedding-gold flex-shrink-0" />
            <span className="font-body text-sm">Minggu, 14 Desember 2025</span>
          </div>
          <div className="flex items-center gap-3 text-muted-foreground">
            <Clock size={16} className="text-wedding-gold flex-shrink-0" />
            <span className="font-body text-sm">Pukul 08.00 - 10.00 WIB</span>
          </div>
          <div className="flex items-start gap-3 text-muted-foreground">
            <MapPin size={16} className="text-wedding-gold flex-shrink-0 mt-0.5" />
            <span className="font-body text-sm">Masjid Al-Ikhlas, Jl. Merdeka No. 123, Jakarta Selatan</span>
          </div>
        </div>
      </motion.div>

      {/* Resepsi Card */}
      <motion.div
        initial={{ opacity: 0, y: 30, rotateX: 10 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="w-full max-w-sm bg-card/80 backdrop-blur-sm rounded-2xl p-5 shadow-card border border-wedding-gold/20 relative overflow-hidden"
      >
        {/* Decorative corner */}
        <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-wedding-gold/10 to-transparent" />
        
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-wedding-blue/10 flex items-center justify-center">
            <span className="text-wedding-gold text-lg">🎊</span>
          </div>
          <h3 className="font-heading text-lg text-wedding-blue-dark font-semibold">
            Resepsi Pernikahan
          </h3>
        </div>
        
        <div className="space-y-2.5 pl-2">
          <div className="flex items-center gap-3 text-muted-foreground">
            <Calendar size={16} className="text-wedding-gold flex-shrink-0" />
            <span className="font-body text-sm">Minggu, 14 Desember 2025</span>
          </div>
          <div className="flex items-center gap-3 text-muted-foreground">
            <Clock size={16} className="text-wedding-gold flex-shrink-0" />
            <span className="font-body text-sm">Pukul 11.00 - 14.00 WIB</span>
          </div>
          <div className="flex items-start gap-3 text-muted-foreground">
            <MapPin size={16} className="text-wedding-gold flex-shrink-0 mt-0.5" />
            <span className="font-body text-sm">Gedung Graha Sarina Vidi, Jl. Gatot Subroto No. 456, Jakarta Selatan</span>
          </div>
        </div>
      </motion.div>

      {/* Love Story Timeline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="mt-12 w-full max-w-sm"
      >
        <p className="font-script text-2xl text-wedding-gold mb-6 text-center">Love Story</p>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-wedding-gold/50 via-wedding-gold to-wedding-gold/50" />
          
          {[
            {
              icon: "💕",
              title: "Awal Bertemu",
              date: "Januari 2020",
              description: "Pertemuan pertama yang tak terduga di acara pernikahan sahabat, sebuah awal dari cerita cinta kami."
            },
            {
              icon: "💍",
              title: "Lamaran",
              date: "Agustus 2025",
              description: "Dengan penuh ketulusan hati, aku memintamu untuk menjadi pendamping hidupku selamanya."
            },
            {
              icon: "💒",
              title: "Menikah",
              date: "14 Desember 2025",
              description: "Hari bahagia dimana kami akan menyatukan cinta dalam ikatan suci pernikahan."
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.8 + index * 0.2 }}
              className="relative flex gap-4 mb-6 last:mb-0"
            >
              {/* Icon circle */}
              <div className="relative z-10 w-10 h-10 rounded-full bg-card border-2 border-wedding-gold flex items-center justify-center shadow-card flex-shrink-0">
                <span className="text-lg">{item.icon}</span>
              </div>
              
              {/* Content */}
              <div className="flex-1 bg-card/60 backdrop-blur-sm rounded-xl p-4 border border-wedding-gold/20 shadow-card">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-heading text-sm font-semibold text-wedding-blue-dark">
                    {item.title}
                  </h4>
                  <span className="font-body text-[10px] text-wedding-gold bg-wedding-gold/10 px-2 py-0.5 rounded-full">
                    {item.date}
                  </span>
                </div>
                <p className="font-body text-xs text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default EventSection;
