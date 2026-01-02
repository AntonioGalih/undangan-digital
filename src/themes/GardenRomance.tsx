
import { motion, useScroll, useTransform } from 'framer-motion';
import { Calendar, Clock, MapPin, Heart, ChevronDown, Gift, MessageCircle, Camera, Flower } from 'lucide-react';
import MusicPlayer from '@/components/invitation/MusicPlayer';
import FloatingElements from '@/components/invitation/FloatingElements';
import CountdownTimer from '@/components/invitation/CountdownTimer';
import RSVPForm from '@/components/invitation/RSVPForm';
import { BaseThemeProps } from './BaseThemeProps';
import { cn } from '@/lib/utils';

const GardenRomance: React.FC<BaseThemeProps> = ({ settings, guestName, currentGuest, onRSVPSubmit }) => {
    const { scrollYProgress } = useScroll();
    const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
    const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.9]);

    const formatDate = (dateString: string) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('id-ID', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const sectionVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: 'easeInOut' as const }
        }
    };

    return (
        <>
            <MusicPlayer autoPlay musicUrl={settings.musicUrl} />
            {/* Customize floating elements for Garden? Maybe not needed to change component internals yet */}
            <FloatingElements />

            <div className="min-h-screen bg-[#FDFBF7] overflow-x-hidden font-body text-stone-700">
                {/* Hero Section */}
                <motion.section
                    style={{ opacity: heroOpacity, scale: heroScale }}
                    className="relative min-h-screen flex items-center justify-center overflow-hidden"
                >
                    {/* Background Image - Garden Theme */}
                    <div className="absolute inset-0">
                        <img
                            src="https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1920&h=1080&fit=crop"
                            alt="Garden Wedding Background"
                            className="w-full h-full object-cover"
                        />
                        {/* Soft white/green overlay */}
                        <div className="absolute inset-0 bg-white/30 backdrop-blur-[1px]" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#FDFBF7] via-transparent to-transparent" />
                    </div>

                    {/* Content */}
                    <div className="relative z-20 text-center px-4 sm:px-6 max-w-3xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.3 }}
                            className="mb-6 flex justify-center"
                        >
                            <div className="p-3 bg-white/80 rounded-full shadow-sm backdrop-blur-sm">
                                <Flower className="w-8 h-8 text-emerald-600" />
                            </div>
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-emerald-800 font-medium tracking-widest uppercase text-xs sm:text-sm mb-4"
                        >
                            The Wedding Of
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                            className="space-y-2"
                        >
                            <h1 className="text-5xl sm:text-6xl md:text-8xl font-display font-bold text-emerald-900 drop-shadow-sm">
                                {settings.groomName.split(' ')[0]}
                            </h1>
                            <div className="flex items-center justify-center gap-4 text-emerald-600 my-2">
                                <div className="h-[1px] w-12 bg-emerald-300"></div>
                                <span className="font-serif italic text-2xl">&</span>
                                <div className="h-[1px] w-12 bg-emerald-300"></div>
                            </div>
                            <h1 className="text-5xl sm:text-6xl md:text-8xl font-display font-bold text-emerald-900 drop-shadow-sm">
                                {settings.brideName.split(' ')[0]}
                            </h1>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8 }}
                            className="mt-8 bg-white/60 backdrop-blur-md py-4 px-8 rounded-full inline-block shadow-sm border border-emerald-100"
                        >
                            <p className="text-emerald-800 font-serif text-lg">
                                {formatDate(settings.akadDate || settings.eventDate)}
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1 }}
                            className="mt-12"
                        >
                            <p className="text-stone-600 italic mb-2">Dear,</p>
                            <div className="bg-emerald-50/80 p-4 rounded-xl border border-emerald-100 min-w-[200px] inline-block shadow-sm">
                                <h3 className="font-display font-bold text-xl text-emerald-900">{guestName}</h3>
                            </div>
                            <p className="text-xs text-stone-500 mt-2">We apologize if there are any spelling errors.</p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.5 }}
                            className="mt-16"
                        >
                            <motion.div
                                animate={{ y: [0, 8, 0] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                <ChevronDown className="w-6 h-6 sm:w-8 sm:h-8 text-emerald-600 mx-auto" />
                            </motion.div>
                        </motion.div>
                    </div>
                </motion.section>

                {/* Couple Section - Leafy/Floral Vibe */}
                <motion.section
                    variants={sectionVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="py-20 px-4 sm:px-6 relative z-20 container mx-auto"
                >
                    <div className="text-center mb-16">
                        <h2 className="text-3xl sm:text-4xl font-display text-emerald-900 mb-6">Groom & Bride</h2>
                        <img src="https://images.unsplash.com/photo-1607513524675-555e714659b8?w=100&h=50&fit=crop&q=80" alt="decoration" className="h-8 mx-auto opacity-50 mb-6 object-contain" />
                        <p className="text-stone-600 max-w-2xl mx-auto italic">
                            "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya diantaramu rasa kasih dan sayang."
                        </p>
                        <p className="text-emerald-700 font-medium mt-2">- QS Ar-Rum: 21</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                        {/* Groom Card */}
                        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-emerald-50 hover:shadow-md transition-shadow flex flex-col items-center">
                            <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-emerald-100 mb-6">
                                <img
                                    src={settings.groomPhotoUrl || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face"}
                                    alt={settings.groomName}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <h3 className="text-2xl font-display font-bold text-emerald-900">{settings.groomName}</h3>
                            <div className="h-1 w-10 bg-emerald-200 my-3"></div>
                            {settings.groomFatherName && settings.groomMotherName && (
                                <p className="text-center text-stone-600">
                                    Putra dari Bapak {settings.groomFatherName} <br /> & Ibu {settings.groomMotherName}
                                </p>
                            )}
                        </div>

                        {/* Bride Card */}
                        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-emerald-50 hover:shadow-md transition-shadow flex flex-col items-center">
                            <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-emerald-100 mb-6">
                                <img
                                    src={settings.bridePhotoUrl || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&crop=face"}
                                    alt={settings.brideName}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <h3 className="text-2xl font-display font-bold text-emerald-900">{settings.brideName}</h3>
                            <div className="h-1 w-10 bg-emerald-200 my-3"></div>
                            {settings.brideFatherName && settings.brideMotherName && (
                                <p className="text-center text-stone-600">
                                    Putri dari Bapak {settings.brideFatherName} <br /> & Ibu {settings.brideMotherName}
                                </p>
                            )}
                        </div>
                    </div>
                </motion.section>

                {/* Event Details - Garden Board Style */}
                <motion.section
                    variants={sectionVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="py-20 px-4 sm:px-6 bg-emerald-50/50"
                >
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-3xl sm:text-4xl font-display text-emerald-900 text-center mb-12">Save The Date</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="bg-white rounded-t-[10rem] rounded-b-[2rem] p-8 text-center shadow-lg border-2 border-emerald-100/50">
                                <div className="inline-flex p-3 bg-emerald-100 rounded-full mb-6">
                                    <Heart className="text-emerald-600 w-6 h-6" />
                                </div>
                                <h3 className="text-2xl font-display text-emerald-800 mb-2">Akad Nikah</h3>
                                <p className="text-stone-500 mb-6 font-serif italic text-sm">Sacred Vows</p>

                                <div className="space-y-4">
                                    <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                                        <Calendar className="w-5 h-5 text-emerald-500" />
                                        <span className="font-medium text-stone-700">{formatDate(settings.akadDate || settings.eventDate)}</span>
                                    </div>
                                    <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                                        <Clock className="w-5 h-5 text-emerald-500" />
                                        <span className="font-medium text-stone-700">{settings.akadStartTime || settings.eventTime} WIB</span>
                                    </div>

                                    <p className="pt-4 text-stone-600 text-sm">
                                        {settings.akadLocation || settings.eventLocation}
                                    </p>
                                </div>
                            </div>

                            <div className="bg-white rounded-t-[10rem] rounded-b-[2rem] p-8 text-center shadow-lg border-2 border-emerald-100/50 mt-8 md:mt-0">
                                <div className="inline-flex p-3 bg-emerald-100 rounded-full mb-6">
                                    <Flower className="text-emerald-600 w-6 h-6" />
                                </div>
                                <h3 className="text-2xl font-display text-emerald-800 mb-2">Resepsi</h3>
                                <p className="text-stone-500 mb-6 font-serif italic text-sm">Wedding Celebration</p>

                                <div className="space-y-4">
                                    <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                                        <Calendar className="w-5 h-5 text-emerald-500" />
                                        <span className="font-medium text-stone-700">{formatDate(settings.resepsiDate || settings.eventDate)}</span>
                                    </div>
                                    <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                                        <Clock className="w-5 h-5 text-emerald-500" />
                                        <span className="font-medium text-stone-700">{settings.resepsiStartTime} WIB</span>
                                    </div>

                                    <p className="pt-4 text-stone-600 text-sm">
                                        {settings.resepsiLocation || settings.eventLocation}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 text-center">
                            <a
                                href={settings.mapsUrl || `https://maps.google.com/?q=${encodeURIComponent(settings.resepsiLocation || settings.akadLocation)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-emerald-700 text-white font-medium hover:bg-emerald-800 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-1"
                            >
                                <MapPin className="w-5 h-5" />
                                Lihat Lokasi Maps
                            </a>
                        </div>
                    </div>
                </motion.section>

                {/* Gallery - Masonry ish */}
                {settings.galleryPhotos && settings.galleryPhotos.length > 0 && (
                    <motion.section
                        variants={sectionVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        className="py-20 px-4 sm:px-6"
                    >
                        <div className="max-w-6xl mx-auto">
                            <h2 className="text-3xl sm:text-4xl font-display text-emerald-900 text-center mb-12">Our Moments</h2>

                            <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
                                {settings.galleryPhotos.map((photo, index) => (
                                    <div key={index} className="break-inside-avoid rounded-2xl overflow-hidden shadow-md">
                                        <img src={photo} alt={`Gallery ${index}`} className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.section>
                )}

                {/* RSVP Form - Clean Card */}
                <motion.section
                    variants={sectionVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    className="py-20 px-4 sm:px-6 bg-emerald-900 text-white relative overflow-hidden"
                >
                    {/* Decorative circles */}
                    <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                    <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3"></div>

                    <div className="max-w-2xl mx-auto relative z-10 text-center">
                        <MessageCircle className="w-12 h-12 text-emerald-300 mx-auto mb-6" />
                        <h2 className="text-3xl sm:text-4xl font-display mb-4">RSVP</h2>
                        <p className="text-emerald-100 mb-10">We would love to have you with us. Please confirm your attendance.</p>

                        <div className="bg-white rounded-3xl p-6 sm:p-8 text-left text-stone-800 shadow-xl">
                            <RSVPForm
                                onConfirm={onRSVPSubmit}
                                guestName={guestName}
                            />
                        </div>
                    </div>
                </motion.section>

                {/* Gift Section */}
                <motion.section
                    variants={sectionVariants}
                    initial="hidden"
                    whileInView="visible"
                    className="py-20 px-4 sm:px-6"
                >
                    <div className="max-w-3xl mx-auto text-center">
                        <Gift className="w-12 h-12 text-emerald-600 mx-auto mb-6" />
                        <h2 className="text-3xl font-display text-emerald-900 mb-8">Wedding Gift</h2>
                        <p className="text-stone-600 mb-10">Your presence is the greatest gift of all. However, if you wish to honor us with a gift, we have set up a registry.</p>

                        <div className="space-y-4">
                            {settings.bankAccounts.map((account, index) => (
                                <div key={index} className="bg-white border border-emerald-100 rounded-xl p-6 flex items-center justify-between shadow-sm max-w-md mx-auto">
                                    <div className="text-left">
                                        <p className="text-xs font-bold text-emerald-600 tracking-wider uppercase">{account.bankName}</p>
                                        <p className="text-lg font-mono mt-1">{account.accountNumber}</p>
                                        <p className="text-sm text-stone-500 mt-1">{account.accountHolder}</p>
                                    </div>
                                    <div className="h-10 w-10 bg-emerald-50 rounded-full flex items-center justify-center">
                                        <Gift className="w-5 h-5 text-emerald-500" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.section>

                <footer className="py-10 text-center bg-[#FDFBF7] border-t border-emerald-50">
                    <Flower className="w-6 h-6 text-emerald-300 mx-auto mb-4" />
                    <p className="font-display text-xl text-emerald-800">{settings.groomName.split(' ')[0]} & {settings.brideName.split(' ')[0]}</p>
                    <p className="text-xs text-stone-400 mt-2">© 2024 Undangan Digital</p>
                </footer>
            </div>
        </>
    );
};

export default GardenRomance;
