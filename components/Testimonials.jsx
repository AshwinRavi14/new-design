'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
    {
        name: 'Sarah Jenkins',
        role: 'Owner, The Highland Retreat',
        quote: 'Gromaxx replaced three different systems and gave us full visibility into our hotel. The AI revenue predictions are game-changing.',
        avatar: '/avatar-2.png',
    },
    {
        name: 'Marcus Thorne',
        role: 'Manager, City Boutique Hotels',
        quote: 'Our kitchen operations have never been smoother. Food cost is down 12% in just two months of using the Gromaxx inventory system.',
        avatar: '/avatar-1.png',
    },
    {
        name: 'Elena Rossi',
        role: 'Operations Director, Villa Serene',
        quote: 'Finally, a platform that understands boutique hospitality. The guest experience module has tripled our direct bookings.',
        avatar: '/avatar-2.png',
    }
];

export default function Testimonials() {
    return (
        <section className="py-24 bg-bg-light" id="customers">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">Hotel Owners Love Gromaxx</h2>
                    <p className="text-lg text-text-muted max-w-2xl mx-auto">
                        Join hundreds of properties worldwide that have optimized their operations with our intelligence platform.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={t.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="card-saas p-8 relative"
                        >
                            <div className="text-primary/10 absolute top-6 right-8">
                                <Quote size={48} />
                            </div>

                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary/20 bg-white">
                                    <Image
                                        src={t.avatar}
                                        alt={t.name}
                                        width={60}
                                        height={60}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div>
                                    <h4 className="font-bold text-navy">{t.name}</h4>
                                    <p className="text-xs text-text-muted">{t.role}</p>
                                </div>
                            </div>

                            <p className="text-text-muted italic leading-relaxed relative z-10">
                                &ldquo;{t.quote}&rdquo;
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
