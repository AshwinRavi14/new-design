'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function FinalCTA() {
    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="relative rounded-[2.5rem] bg-navy overflow-hidden p-12 md:p-24 text-center">
                    {/* Background decoration */}
                    <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary rounded-full blur-[160px]" />
                    </div>

                    <div className="relative z-10">
                        <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
                            Run Your Hotel <br /> With Intelligence
                        </h2>
                        <p className="text-lg md:text-xl text-white/50 mb-10 max-w-2xl mx-auto">
                            Join hundreds of modern boutique hotels transforming their operations with Gromaxx. Start your 14-day free trial today.
                        </p>

                        <div className="flex flex-wrap justify-center gap-4 mb-16">
                            <button className="btn-primary px-10 text-lg shadow-xl shadow-primary/20">
                                Book a Demo
                            </button>
                            <button className="px-10 py-4 rounded-lg font-bold text-white border border-white/20 hover:bg-white/10 transition-all">
                                Contact Sales
                            </button>
                        </div>

                        {/* Visual: Composite Device Mockup */}
                        <motion.div
                            initial={{ y: 50, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            className="max-w-4xl mx-auto relative mt-10"
                        >
                            <div className="rounded-xl overflow-hidden border-4 border-white/10 shadow-2xl">
                                <Image
                                    src="/hero-laptop.png"
                                    alt="Gromaxx Laptop Dashboard"
                                    width={1200}
                                    height={800}
                                    className="w-full h-auto"
                                />
                            </div>
                            <div className="absolute -bottom-10 -right-10 w-48 md:w-64 border-4 border-navy rounded-3xl shadow-2xl overflow-hidden hidden md:block">
                                <Image
                                    src="/hero-mobile.png"
                                    alt="Gromaxx Mobile App"
                                    width={400}
                                    height={800}
                                    className="w-full h-auto"
                                />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
