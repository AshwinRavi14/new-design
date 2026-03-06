'use client';
import { motion } from 'framer-motion';

const brands = ['AMAN', 'ROSEWOOD', 'BELMOND', 'SOHO HOUSE', 'SIX SENSES', 'EDITION'];
const stats = [
    { label: 'Rooms Managed', value: '2,500+' },
    { label: 'Revenue Increase', value: '18%' },
    { label: 'Time Saved', value: '35%' },
];

export default function TrustBar() {
    return (
        <section className="py-12 bg-white border-y border-border/50">
            <div className="max-w-7xl mx-auto px-6">
                <p className="text-center text-xs font-bold tracking-[0.2em] text-text-muted uppercase mb-10">
                    Trusted by modern boutique hotels
                </p>

                {/* Logo Row */}
                <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16 mb-16 opacity-30 grayscale contrast-125">
                    {brands.map((brand) => (
                        <span key={brand} className="text-xl font-black tracking-tighter text-navy">{brand}</span>
                    ))}
                </div>

                {/* Metrics Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-border/50 pt-16">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="text-center"
                        >
                            <div className="text-4xl md:text-5xl font-extrabold text-navy mb-2">{stat.value}</div>
                            <div className="text-sm font-semibold text-text-muted">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
