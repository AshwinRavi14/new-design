'use client';
import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { AppWindow, Settings, Bell, Search, Plus, Calendar, Package, BarChart3, UserCheck } from 'lucide-react';

const tabs = [
    { id: 'bookings', label: 'Room Management', icon: Calendar, image: '/hero-laptop.png' },
    { id: 'kitchen', label: 'Kitchen Dashboard', icon: Package, image: '/feature-booking.png' },
    { id: 'finance', label: 'Finance Analytics', icon: BarChart3, image: '/feature-revenue.png' },
    { id: 'guest', label: 'Guest Experience', icon: UserCheck, image: '/hero-laptop.png' },
];

export default function ProductDemo() {
    const [activeTab, setActiveTab] = useState('bookings');

    return (
        <section className="py-24 bg-bg-light overflow-hidden" id="demo">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">The Command Center</h2>
                    <p className="text-lg text-text-muted max-w-2xl mx-auto">
                        Get a birds-eye view of your entire property. All modules connected, all data synchronized in real-time.
                    </p>
                </div>

                {/* Interactive Tabs */}
                <div className="flex flex-wrap justify-center gap-2 mb-12">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all ${activeTab === tab.id
                                    ? 'bg-primary text-white shadow-lg'
                                    : 'bg-white text-text-muted border border-border hover:bg-bg-light'
                                }`}
                        >
                            <tab.icon size={18} />
                            {tab.label}
                        </button>
                    ))}
                </div>

                <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="relative bg-white rounded-3xl shadow-saas-lg border border-border p-4 md:p-8"
                >
                    {/* Dashboard Header UI Mock */}
                    <div className="hidden md:flex items-center justify-between mb-8 pb-6 border-b border-border">
                        <div className="flex items-center gap-6">
                            <div className="flex items-center gap-2 text-primary">
                                <AppWindow size={20} />
                                <span className="font-bold">Dashboard / {tabs.find(t => t.id === activeTab).label}</span>
                            </div>
                            <span className="text-text-muted hover:text-navy cursor-pointer transition-colors">Team</span>
                            <span className="text-text-muted hover:text-navy cursor-pointer transition-colors">Analytics</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                                <input
                                    type="text"
                                    placeholder="Search..."
                                    className="pl-10 pr-4 py-2 bg-bg-light border-none rounded-lg text-sm w-48 focus:ring-2 focus:ring-primary/20 outline-none"
                                />
                            </div>
                            <div className="p-2 hover:bg-bg-light rounded-lg transition-colors cursor-pointer text-text-muted">
                                <Bell size={20} />
                            </div>
                            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-hover transition-colors">
                                <Plus size={18} />
                                New Entry
                            </button>
                        </div>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeTab}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.3 }}
                                    className="rounded-2xl overflow-hidden border border-border shadow-sm bg-bg-light"
                                >
                                    <Image
                                        src={tabs.find(t => t.id === activeTab).image}
                                        alt={activeTab}
                                        width={1200}
                                        height={800}
                                        className="w-full h-auto"
                                    />
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        <div className="space-y-6">
                            <div className="card-saas p-6">
                                <h4 className="font-bold text-navy mb-4 flex items-center gap-2">
                                    <Settings size={18} className="text-primary" />
                                    Integration Ecosystem
                                </h4>
                                <div className="grid grid-cols-4 gap-4">
                                    {['B', 'A', 'S', 'Q', 'X', 'E', 'G', 'Z'].map(c => (
                                        <div key={c} className="aspect-square bg-bg-light rounded-lg flex items-center justify-center font-bold text-navy hover:bg-primary/10 transition-colors cursor-pointer border border-border">
                                            {c}
                                        </div>
                                    ))}
                                </div>
                                <button className="w-full mt-6 py-2 text-sm font-semibold text-primary hover:bg-primary/5 rounded-lg border border-primary/20 transition-all">
                                    Browse All
                                </button>
                            </div>

                            <div className="card-saas p-6 bg-navy text-white border-navy">
                                <span className="text-[10px] font-black uppercase tracking-widest text-primary mb-2 block">Premium Insight</span>
                                <h4 className="text-lg font-bold mb-4">Dedicated Support</h4>
                                <p className="text-sm text-white/50 mb-6 leading-relaxed">
                                    Gromaxx Pro includes 24/7 dedicated support for your property.
                                </p>
                                <div className="flex -space-x-2">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="w-8 h-8 rounded-full border-2 border-navy bg-white/20" />
                                    ))}
                                    <div className="w-8 h-8 rounded-full border-2 border-navy bg-primary flex items-center justify-center text-[10px] font-bold">+12</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
