'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
    {
        q: 'How long does it take to set up Gromaxx?',
        a: 'Setup usually takes 1-2 weeks depending on the size of your property and existing data. Our implementation team handles the migration for you.',
    },
    {
        q: 'Does it integrate with my existing PMS?',
        a: 'Yes, Gromaxx offers native integrations with most major PMS systems and can also function as a standalone platform.',
    },
    {
        q: 'What is the pricing model?',
        a: 'We offer per-room pricing tailored to boutique hospitality, starting at a flat monthly fee with no hidden commissions on bookings.',
    },
    {
        q: 'Is there a mobile app for my staff?',
        a: 'Absolutely. We provide native iOS and Android apps for housekeeping and maintenance teams to track tasks in real-time.',
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState(null);

    return (
        <section className="py-24 bg-white" id="faq">
            <div className="max-w-3xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-navy mb-4">Frequently Asked Questions</h2>
                    <p className="text-base text-text-muted">
                        Everything you need to know about implementing Gromaxx at your property.
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, i) => (
                        <div key={i} className="border-b border-border">
                            <button
                                className="w-full py-6 flex items-center justify-between text-left hover:text-primary transition-colors"
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                            >
                                <span className="text-lg font-bold text-navy">{faq.q}</span>
                                {openIndex === i ? <Minus size={20} className="text-primary" /> : <Plus size={20} />}
                            </button>

                            <AnimatePresence>
                                {openIndex === i && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="overflow-hidden"
                                    >
                                        <p className="pb-6 text-text-muted leading-relaxed">
                                            {faq.a}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
