'use client';
import { motion } from 'framer-motion';

const integrations = [
    'Booking.com', 'Airbnb', 'Stripe', 'QuickBooks', 'Xero', 'Expedia', 'Google Calendar', 'Zapier'
];

export default function Integrations() {
    return (
        <section className="py-24 bg-white" id="integrations">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">Works With Your Existing Tools</h2>
                    <p className="text-lg text-text-muted max-w-2xl mx-auto">
                        Gromaxx seamlessly connects with the apps and services you already use to run your business.
                    </p>
                </div>

                <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
                    {integrations.map((app, i) => (
                        <motion.div
                            key={app}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.05 }}
                            whileHover={{ y: -5, shadow: '0 10px 25px rgba(0,0,0,0.1)' }}
                            className="px-8 py-5 rounded-2xl border border-border bg-white flex items-center gap-3 cursor-pointer group hover:border-primary/40 transition-all"
                        >
                            <div className="w-8 h-8 bg-bg-light rounded-lg flex items-center justify-center font-black text-xs text-navy group-hover:bg-primary group-hover:text-white transition-colors">
                                {app[0]}
                            </div>
                            <span className="font-bold text-navy">{app}</span>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <button className="text-primary font-bold hover:underline">
                        View all 50+ integrations &rarr;
                    </button>
                </div>
            </div>
        </section>
    );
}
