import { motion } from "framer-motion";
import { Gift, Copy, CreditCard, Check } from "lucide-react";
import { useState } from "react";

const GiftSection = () => {
  const [copiedBank, setCopiedBank] = useState<string | null>(null);

  const banks = [
    { name: "Bank BCA", account: "1234567890", holder: "Rhesi Amalia", color: "from-blue-500/20 to-blue-600/20" },
    { name: "Bank Mandiri", account: "0987654321", holder: "Rusdi Pratama", color: "from-yellow-500/20 to-yellow-600/20" },
  ];

  const handleCopy = (account: string, bankName: string) => {
    navigator.clipboard.writeText(account);
    setCopiedBank(bankName);
    setTimeout(() => setCopiedBank(null), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-16 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-wedding-blue-light/5 to-background" />

      {/* Section title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="text-center mb-6 relative z-10"
      >
        <div className="flex items-center justify-center gap-2 mb-2">
          <Gift size={20} className="text-wedding-gold" />
          <p className="font-script text-3xl text-wedding-gold">Wedding Gift</p>
        </div>
        <h2 className="font-heading text-lg text-wedding-blue-dark">Kado & Hadiah Pernikahan</h2>
      </motion.div>

      {/* Gift icon animation */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
        className="mb-6 relative z-10"
      >
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-wedding-gold/20 to-wedding-gold/5 flex items-center justify-center border border-wedding-gold/30 rotate-3">
          <Gift size={36} className="text-wedding-gold" />
        </div>
      </motion.div>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="font-body text-xs text-center text-muted-foreground mb-8 max-w-xs leading-relaxed relative z-10"
      >
        Tanpa mengurangi rasa hormat, bagi Bapak/Ibu/Saudara/i yang ingin memberikan 
        tanda kasih kepada kedua mempelai, dapat melalui transfer ke rekening berikut:
      </motion.p>

      {/* Bank accounts */}
      <div className="w-full max-w-sm space-y-4 relative z-10">
        {banks.map((bank, index) => (
          <motion.div
            key={bank.name}
            initial={{ opacity: 0, y: 20, rotateX: 10 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 + index * 0.15 }}
            className={`bg-gradient-to-r ${bank.color} backdrop-blur-sm p-4 rounded-xl border border-wedding-gold/20 shadow-card relative overflow-hidden`}
          >
            {/* Card decoration */}
            <div className="absolute top-0 right-0 w-20 h-20 bg-wedding-gold/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            
            <div className="flex items-center gap-2 mb-3">
              <CreditCard size={18} className="text-wedding-blue" />
              <p className="font-heading text-sm text-wedding-blue-dark font-semibold">{bank.name}</p>
            </div>
            
            <div className="bg-card/80 rounded-lg p-3 mb-3">
              <p className="font-body text-lg text-foreground font-mono tracking-wider text-center">
                {bank.account}
              </p>
            </div>
            
            <p className="font-body text-xs text-muted-foreground mb-3">
              a.n. <span className="text-foreground font-medium">{bank.holder}</span>
            </p>
            
            <button
              onClick={() => handleCopy(bank.account, bank.name)}
              className={`w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-body text-xs transition-all duration-300 ${
                copiedBank === bank.name
                  ? "bg-wedding-gold text-primary-foreground"
                  : "bg-card hover:bg-wedding-gold/10 text-wedding-blue-dark border border-wedding-gold/20"
              }`}
            >
              {copiedBank === bank.name ? (
                <>
                  <Check size={14} />
                  Nomor Rekening Tersalin!
                </>
              ) : (
                <>
                  <Copy size={14} />
                  Salin Nomor Rekening
                </>
              )}
            </button>
          </motion.div>
        ))}
      </div>

      {/* Thank you note */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="font-body text-xs text-center text-muted-foreground mt-8 max-w-xs italic relative z-10"
      >
        Kehadiran dan doa restu Anda adalah hadiah terindah bagi kami
      </motion.p>
    </div>
  );
};

export default GiftSection;
