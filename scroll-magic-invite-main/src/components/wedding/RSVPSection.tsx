import { motion } from "framer-motion";
import { useState } from "react";
import { Check, X, Send, MessageCircle, User } from "lucide-react";

const RSVPSection = () => {
  const [attendance, setAttendance] = useState<"hadir" | "tidak" | null>(null);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (name && message) {
      setSubmitted(true);
      // Here you would typically send to backend
    }
  };

  const wishes = [
    { name: "Budi Santoso", message: "Semoga menjadi keluarga yang sakinah, mawaddah, warahmah. Aamiin Ya Rabbal Alamin! 🤲", time: "2 jam lalu" },
    { name: "Dewi Lestari", message: "Selamat menempuh hidup baru untuk Rhesi & Rusdi. Semoga bahagia selalu sampai Jannah! 💕", time: "5 jam lalu" },
    { name: "Ahmad Fauzi", message: "Barakallahu lakuma wa baraka alaikuma wa jama'a bainakuma fi khair 🤍", time: "1 hari lalu" },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-16 bg-gradient-to-b from-background via-wedding-cream to-background">
      {/* Section title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="text-center mb-8"
      >
        <div className="flex items-center justify-center gap-2 mb-2">
          <MessageCircle size={20} className="text-wedding-gold" />
          <p className="font-script text-3xl text-wedding-gold">RSVP</p>
        </div>
        <h2 className="font-heading text-lg text-wedding-blue-dark">Konfirmasi Kehadiran</h2>
      </motion.div>

      {!submitted ? (
        <>
          {/* Name input */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="w-full max-w-sm mb-4"
          >
            <div className="relative">
              <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-wedding-gold" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama lengkap Anda"
                className="w-full pl-11 pr-4 py-3 bg-card border border-wedding-gold/20 rounded-xl font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-wedding-gold transition-colors"
              />
            </div>
          </motion.div>

          {/* Attendance buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex gap-3 mb-4"
          >
            <button
              onClick={() => setAttendance("hadir")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-body text-sm transition-all duration-300 ${
                attendance === "hadir"
                  ? "bg-wedding-blue text-primary-foreground shadow-elegant"
                  : "bg-card border border-wedding-gold/20 text-muted-foreground hover:border-wedding-gold hover:bg-wedding-gold/5"
              }`}
            >
              <Check size={16} />
              Hadir
            </button>
            <button
              onClick={() => setAttendance("tidak")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-body text-sm transition-all duration-300 ${
                attendance === "tidak"
                  ? "bg-wedding-blue text-primary-foreground shadow-elegant"
                  : "bg-card border border-wedding-gold/20 text-muted-foreground hover:border-wedding-gold hover:bg-wedding-gold/5"
              }`}
            >
              <X size={16} />
              Tidak Hadir
            </button>
          </motion.div>

          {/* Message textarea */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-full max-w-sm"
          >
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Kirimkan ucapan & doa terbaik untuk kedua mempelai..."
              className="w-full h-28 px-4 py-3 bg-card border border-wedding-gold/20 rounded-xl font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-wedding-gold transition-colors resize-none"
            />
          </motion.div>

          {/* Submit button */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSubmit}
            className="mt-4 flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-wedding-blue to-wedding-blue/90 text-primary-foreground rounded-full font-body text-sm tracking-wide shadow-elegant transition-all duration-300"
          >
            <Send size={16} />
            Kirim Ucapan
          </motion.button>
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center bg-card/80 backdrop-blur-sm rounded-2xl p-6 border border-wedding-gold/20"
        >
          <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-wedding-gold/20 flex items-center justify-center">
            <Check size={24} className="text-wedding-gold" />
          </div>
          <p className="font-heading text-lg text-wedding-blue-dark mb-1">Terima Kasih!</p>
          <p className="font-body text-sm text-muted-foreground">Ucapan Anda telah terkirim</p>
        </motion.div>
      )}

      {/* Wishes list */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="w-full max-w-sm mt-10"
      >
        <h3 className="font-heading text-base text-wedding-blue-dark text-center mb-4">
          Ucapan & Doa 💝
        </h3>
        
        <div className="space-y-3 max-h-48 overflow-y-auto custom-scrollbar pr-1">
          {wishes.map((wish, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
              className="bg-card/80 backdrop-blur-sm p-4 rounded-xl border border-wedding-gold/10"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="font-heading text-sm text-wedding-blue-dark font-medium">{wish.name}</p>
                <span className="font-body text-[10px] text-muted-foreground">{wish.time}</span>
              </div>
              <p className="font-body text-xs text-muted-foreground leading-relaxed">{wish.message}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default RSVPSection;
