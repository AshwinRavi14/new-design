'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Sparkles, TrendingUp, AlertCircle, ShoppingCart } from 'lucide-react';

const aiCards = [
    {
        title: 'AI Revenue Forecast',
        desc: 'Predict weekend occupancy with 95% accuracy using machine learning.',
        icon: TrendingUp,
        color: 'text-blue-500',
        bg: 'bg-blue-50',
    },
    {
        title: 'AI Kitchen Cost Alerts',
        desc: 'Suggest inventory purchases and detect price anomalies in real-time.',
        icon: ShoppingCart,
        color: 'text-green-500',
        bg: 'bg-green-50',
    },
    {
        title: 'AI Pricing Optimization',
        desc: 'Automatically adjust room pricing based on competitor and demand data.',
        icon: AlertCircle,
        color: 'text-purple-500',
        bg: 'bg-purple-50',
    }
];

export default function AISection() {
    return (
        <section className="py-24 bg-white overflow-hidden" id="ai">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-20">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-bold mb-4">
                        <Sparkles size={16} />
                        INTELLIGENT PULSE
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">AI That Helps You Run Your Hotel Smarter</h2>
                    <p className="text-lg text-text-muted max-w-2xl mx-auto">
                        Gromaxx doesn&apos;t just store data; it interprets it. Our AI engine works in the background to provide actionable insights.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left: AI Cards */}
                    <div className="space-y-6">
                        {aiCards.map((card, i) => (
                            <motion.div
                                key={card.title}
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="flex items-start gap-6 p-6 rounded-2xl border border-border hover:border-primary/30 hover:shadow-saas transition-all group"
                            >
                                <div className={`p-3 rounded-xl ${card.bg} ${card.color}`}>
                                    <card.icon size={24} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-navy mb-2">{card.title}</h3>
                                    <p className="text-text-muted leading-relaxed">{card.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Right: AI Panel Visual */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
                        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="absolute inset-0 bg-primary/20 rounded-full blur-[120px] -z-10 animate-pulse" />
                        <div className="card-saas p-4 md:p-8 bg-white/90 backdrop-blur-xl">
                            <div className="flex items-center justify-between mb-6 pb-4 border-b">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white">
                                        <Sparkles size={16} />
                                    </div>
                                    <span className="font-bold text-navy">Gromaxx AI Assistant</span>
                                </div>
                                <div className="flex gap-1.5">
                                    <div className="w-2 h-2 rounded-full bg-border" />
                                    <div className="w-2 h-2 rounded-full bg-border" />
                                </div>
                            </div>

                            <Image
                                src="/ai-panel.png"
                                alt="AI Intelligence Panel"
                                width={800}
                                height={600}
                                className="w-full h-auto rounded-xl shadow-lg border"
                            />

                            <div className="mt-6 flex items-center gap-3 p-4 bg-primary/5 rounded-xl border border-primary/10">
                                <div className="w-2 h-2 rounded-full bg-primary animate-ping" />
                                <p className="text-sm font-medium text-primary">AI is suggesting a price increase for Platinum Suites for tomorrow.</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
