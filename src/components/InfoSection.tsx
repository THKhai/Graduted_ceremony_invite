import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin } from 'lucide-react';

export default function InfoSection() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    return (
        <section id="info" className="py-20 px-4 bg-slate-50">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={containerVariants}
                    className="grid md:grid-cols-2 gap-12 items-center"
                >
                    {/* Text Content */}
                    <div className="space-y-8">
                        <motion.h2 variants={itemVariants} className="text-4xl font-serif font-bold text-slate-900 mb-6 border-l-4 border-gold-500 pl-4">
                            Event Details
                        </motion.h2>

                        <motion.div variants={itemVariants} className="space-y-6">
                            <div className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-md border border-slate-100 hover:shadow-lg transition-shadow">
                                <Calendar className="w-8 h-8 text-gold-600 mt-1" />
                                <div>
                                    <h3 className="text-xl font-semibold text-slate-800">Date</h3>
                                    <p className="text-slate-600">Saturday, December 20th, 2025</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-md border border-slate-100 hover:shadow-lg transition-shadow">
                                <Clock className="w-8 h-8 text-gold-600 mt-1" />
                                <div>
                                    <h3 className="text-xl font-semibold text-slate-800">Time</h3>
                                    <p className="text-slate-600">
                                        <span className="font-medium">Reception:</span> 7:15 AM - 8:00 AM<br />
                                        <span className="font-medium">Ceremony:</span> 8:00 AM - 12:00 PM
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 p-6 bg-white rounded-xl shadow-md border border-slate-100 hover:shadow-lg transition-shadow">
                                <MapPin className="w-8 h-8 text-gold-600 mt-1" />
                                <div>
                                    <h3 className="text-xl font-semibold text-slate-800">Location</h3>
                                    <p className="text-slate-600">University of Science</p>
                                    <p className="text-slate-500 text-sm">Giảng đường 01, cơ sở 227 Nguyễn Văn Cừ, phường Chợ Quán, TP.HCM</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Map/Image Placeholder */}
                    <motion.div variants={itemVariants} className="h-full min-h-[400px] bg-slate-200 rounded-2xl overflow-hidden shadow-xl relative group">
                        {/* Base Image: Map.png (Visible by default) */}
                        <div className="absolute inset-0">
                            <img
                                src="/Map.png"
                                alt="Map Location"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Overlay Image: hcmus.jpg (Fades in on hover) */}
                        <img
                            src="/hcmus.jpg"
                            alt="HCMUS Campus"
                            className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
