'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Play, CheckCircle2 } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-white">
            {/* Background Shapes */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 rounded-bl-[200px] -z-10" />
            <div className="absolute top-1/4 left-10 w-64 h-64 bg-primary/10 rounded-full blur-[100px] -z-10" />

            <div className="max-w-7xl mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
                            <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
                            Trusted by 500+ Boutique Hotels
                        </div>

                        <h1 className="text-5xl md:text-7xl font-extrabold text-navy leading-[1.1] mb-6">
                            Run Your Boutique Hotel <br />
                            <span className="text-primary tracking-tight">From One Platform</span>
                        </h1>

                        <p className="text-lg md:text-xl text-text-muted leading-relaxed mb-10 max-w-xl">
                            Bookings, kitchen operations, staff coordination, and AI-powered financial insights &mdash; all in one unified dashboard.
                        </p>

                        <div className="flex flex-wrap gap-4 mb-12">
                            <button className="btn-primary px-8 text-lg group">
                                Request Demo
                                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button className="btn-secondary px-8 text-lg group">
                                <Play size={18} className="mr-2 fill-navy" />
                                Watch 2 min Tour
                            </button>
                        </div>

                        <div className="grid grid-cols-2 gap-y-4 sm:flex sm:items-center sm:gap-x-8">
                            {[
                                'No setup fee',
                                '24/7 Support',
                                'Native App',
                                'API Access'
                            ].map((item) => (
                                <div key={item} className="flex items-center gap-2 text-[15px] font-medium text-text-muted">
                                    <CheckCircle2 size={18} className="text-green-500" />
                                    {item}
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Visuals */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, x: 50 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="relative"
                    >
                        {/* Laptop UI */}
                        <div className="relative z-10 w-full rounded-2xl shadow-saas-lg bg-navy p-1 pb-0 overflow-hidden">
                            <div className="bg-white rounded-t-xl py-2 px-4 flex items-center gap-1.5 border-b">
                                <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                                <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                            </div>
                            <div className="bg-white">
                                <Image
                                    src="/hero-laptop.png"
                                    alt="Gromaxx Laptop Dashboard"
                                    width={1200}
                                    height={800}
                                    className="w-full h-auto"
                                />
                            </div>
                        </div>

                        {/* Mobile UI Overlay */}
                        <motion.div
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ duration: 1, delay: 0.6 }}
                            className="absolute -bottom-10 -left-10 md:-left-20 z-20 w-[180px] md:w-[260px] rounded-[2.5rem] border-[8px] border-navy shadow-saas-lg overflow-hidden bg-white"
                        >
                            <Image
                                src="/hero-mobile.png"
                                alt="Gromaxx Mobile App"
                                width={400}
                                height={800}
                                className="w-full h-auto"
                            />
                        </motion.div>

                        {/* Float Element: Check-in Alert */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -top-10 -right-5 z-20 hidden md:block w-64 glass-card p-4 translate-x-5"
                        >
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-[10px] font-black tracking-widest text-text-muted uppercase">Today&apos;s Alerts</span>
                                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                            </div>
                            <div className="space-y-3">
                                <div className="flex items-center gap-3 p-2 bg-bg-light rounded-lg">
                                    <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center text-primary font-bold text-xs text-[10px]">IN</div>
                                    <div>
                                        <p className="text-[11px] font-bold text-navy">New Check-in</p>
                                        <p className="text-[10px] text-text-muted">Rm 204 · Alice Smith</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 p-2 bg-bg-light rounded-lg">
                                    <div className="w-8 h-8 rounded bg-green-500/10 flex items-center justify-center text-green-600 font-bold text-xs text-[10px]">OK</div>
                                    <div>
                                        <p className="text-[11px] font-bold text-navy">Inventory Replenished</p>
                                        <p className="text-[10px] text-text-muted">Linen stock: 100%</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
