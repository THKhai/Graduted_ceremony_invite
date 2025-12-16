
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-900 text-white py-20 md:py-0">
            {/* Background Gradient & Effects */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-black opacity-80"></div>
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>

            <div className="relative z-10 px-4 w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 md:gap-2">
                {/* Left Content: Text */}
                <div className="flex-1 text-center md:text-left order-2 md:order-1">
                    <motion.h2
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-gold-400 font-serif text-xl md:text-2xl tracking-widest uppercase mb-4"
                    >
                        You Are Invited
                    </motion.h2>

                    <motion.h1
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 drop-shadow-lg leading-tight"
                    >
                        Graduation <br /> Ceremony
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="text-lg md:text-xl text-gray-300 mb-8 font-light max-w-lg mx-auto md:mx-0"
                    >
                        Join us in celebrating this milestone moment. A journey of knowledge, friendship, and new beginnings.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                    >
                        <a href="#info" className="inline-flex items-center gap-2 px-8 py-3 bg-gold-500 hover:bg-gold-600 text-slate-900 font-semibold rounded-full transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(255,193,7,0.3)]">
                            <Sparkles className="w-5 h-5" />
                            Event Details
                        </a>
                    </motion.div>
                </div>

                {/* Right Content: Avatar */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="flex-1 flex justify-center md:justify-end order-1 md:order-2"
                >
                    <div className="relative w-72 h-auto md:w-[450px] overflow-hidden">
                        {/* Main Image */}
                        <img
                            src="/avarta-hero.png"
                            alt="Graduate Avatar"
                            className="w-full h-full object-cover"
                        />

                        {/* Gradient Overlay for Fade Effect (Darker from shoulders down) */}
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-900 pointer-events-none"></div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}