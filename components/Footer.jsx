'use client';
import { LayoutDashboard } from 'lucide-react';

const footerLinks = {
    Product: ['Features', 'Solutions', 'Pricing', 'Integrations', 'API'],
    Company: ['About Gromaxx', 'Careers', 'Blog', 'Newsroom'],
    Resources: ['Documentation', 'Support Center', 'Community', 'Security', 'Privacy'],
};

export default function Footer() {
    return (
        <footer className="bg-bg-light pt-24 pb-12 border-t border-border">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-20">
                    {/* Brand Column */}
                    <div className="col-span-2">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
                                <LayoutDashboard size={18} />
                            </div>
                            <span className="text-xl font-bold text-navy">Gromaxx</span>
                        </div>
                        <p className="text-text-muted max-w-xs leading-relaxed mb-8">
                            The intelligent operating system for boutique hospitality. Scale your property with data-driven confidence.
                        </p>
                        <div className="flex gap-4">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="w-10 h-10 rounded-full bg-white border border-border flex items-center justify-center text-text-muted hover:text-primary hover:border-primary transition-all cursor-pointer shadow-sm">
                                    {/* Social Icon Placeholder */}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Links Columns */}
                    {Object.entries(footerLinks).map(([title, links]) => (
                        <div key={title}>
                            <h4 className="font-bold text-navy mb-6">{title}</h4>
                            <ul className="space-y-4">
                                {links.map(link => (
                                    <li key={link}>
                                        <a href="#" className="text-text-muted hover:text-primary transition-colors hover:translate-x-1 inline-block transition-transform">
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="border-t border-border pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-sm text-text-muted">
                        © 2025 Gromaxx Intelligence Inc. All rights reserved.
                    </p>
                    <div className="flex gap-8">
                        <a href="#" className="text-sm text-text-muted hover:text-navy">Terms of Service</a>
                        <a href="#" className="text-sm text-text-muted hover:text-navy">Privacy Policy</a>
                        <a href="#" className="text-sm text-text-muted hover:text-navy">Cookie Settings</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
