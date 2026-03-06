'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const coreFeatures = [
    'Room Booking & Channel Sync',
    'Kitchen Inventory & Food Cost',
    'Staff & Housekeeping Tasks',
    'Finance & Expense Tracking',
    'AI Decision Insights',
];

export default function ProductOverview() {
    return (
        <section className="py-24 bg-bg-light overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Side: Dashboard Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="rounded-2xl overflow-hidden shadow-saas-lg border border-border bg-white p-2">
                            <Image
                                src="/hero-laptop.png"
                                alt="Gromaxx Dashboard Landscape"
                                width={1000}
                                height={700}
                                className="w-full h-auto rounded-xl"
                            />
                        </div>
                        {/* Overlay badge */}
                        <div className="absolute -bottom-6 -right-6 bg-primary text-white p-6 rounded-2xl shadow-xl hidden md:block">
                            <div className="text-3xl font-bold mb-1">98%</div>
                            <div className="text-xs font-medium opacity-80">Guest Satisfaction</div>
                        </div>
                    </motion.div>

                    {/* Right Side: Feature List */}
                    <div className="space-y-8">
                        <h2 className="text-4xl md:text-5xl font-bold text-navy leading-tight">
                            Everything Your Hotel <br /> Needs In One System
                        </h2>
                        <p className="text-lg text-text-muted leading-relaxed">
                            Stop toggling between disconnected spreadsheets and old software. Gromaxx unites your entire operation in a single enterprise-grade interface.
                        </p>

                        <div className="space-y-4 pt-4">
                            {coreFeatures.map((item, i) => (
                                <motion.div
                                    key={item}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="flex items-center gap-4"
                                >
                                    <div className="p-1 rounded-full bg-primary/10 text-primary">
                                        <CheckCircle2 size={24} />
                                    </div>
                                    <span className="text-lg font-semibold text-navy">{item}</span>
                                </motion.div>
                            ))}
                        </div>

                        <div className="pt-8">
                            <button className="btn-primary px-10">
                                Explore the Platform
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
