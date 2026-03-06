'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Calendar, Package, Users, BarChart3, ChevronRight } from 'lucide-react';

const features = [
    {
        title: 'Room Booking Management',
        desc: 'Real-time calendar dashboard with 2-way OTA synchronization from Booking.com and Airbnb.',
        icon: Calendar,
        image: '/feature-booking.png',
        color: 'bg-blue-500',
    },
    {
        title: 'Kitchen & Inventory',
        desc: 'Monitor ingredient levels, automate purchasing, and analyze food cost trends instantly.',
        icon: Package,
        image: '/feature-revenue.png',
        color: 'bg-green-500',
    },
    {
        title: 'Staff Coordination',
        desc: 'Automate housekeeping schedules and staff shifts with a centralized task management system.',
        icon: Users,
        color: 'bg-orange-500',
    },
    {
        title: 'Revenue & Analytics',
        desc: 'Advanced occupancy forecasting and revenue trends to help you make data-driven decisions.',
        icon: BarChart3,
        image: '/feature-revenue.png',
        color: 'bg-purple-500',
    }
];

export default function Features() {
    return (
        <section className="py-24 bg-white" id="features">
            <div className="max-w-7xl mx-auto px-6">
                {/* Trusted Section */}
                <div className="text-center mb-24">
                    <p className="text-sm font-bold tracking-[0.2em] text-text-muted uppercase mb-10">
                        STRATEGIC PARTNERS & TRUSTED BY
                    </p>
                    <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
                        {['ACCOR', 'MARRIOTT', 'HYATT', 'HILTON', 'IHG', 'RADISSON'].map((brand) => (
                            <span key={brand} className="text-2xl font-black tracking-tighter text-navy">{brand}</span>
                        ))}
                    </div>
                </div>

                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">Precision-Engineered Features</h2>
                    <p className="text-lg text-text-muted max-w-2xl mx-auto">
                        Everything you need to run a high-performing boutique hotel, designed for maximum efficiency.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {features.map((f, i) => (
                        <motion.div
                            key={f.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="card-saas p-8 flex flex-col group"
                        >
                            <div className="flex items-start justify-between mb-8">
                                <div className={`p-3 rounded-xl ${f.color} text-white shadow-lg`}>
                                    <f.icon size={24} />
                                </div>
                                <button className="text-primary font-semibold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    Learn more <ChevronRight size={16} />
                                </button>
                            </div>

                            <h3 className="text-2xl font-bold text-navy mb-3">{f.title}</h3>
                            <p className="text-text-muted leading-relaxed mb-8">{f.desc}</p>

                            {f.image && (
                                <div className="mt-auto rounded-xl overflow-hidden border border-border bg-bg-light">
                                    <Image
                                        src={f.image}
                                        alt={f.title}
                                        width={600}
                                        height={400}
                                        className="w-full h-auto transform group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
