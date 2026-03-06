'use client';
import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Globe, LayoutDashboard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
    { name: 'Product', href: '#', hasDropdown: true },
    { name: 'Solutions', href: '#', hasDropdown: true },
    { name: 'Pricing', href: '#' },
    { name: 'Resources', href: '#', hasDropdown: true },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md border-b border-border py-3 shadow-sm' : 'bg-transparent py-5'
            }`}>
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-2 cursor-pointer group">
                    <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center text-white shadow-lg transition-transform group-hover:scale-110">
                        <LayoutDashboard size={20} />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-navy">Gromaxx</span>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="group flex items-center gap-1 text-[15px] font-medium text-text-muted hover:text-primary transition-colors"
                        >
                            {link.name}
                            {link.hasDropdown && (
                                <ChevronDown size={14} className="group-hover:translate-y-0.5 transition-transform" />
                            )}
                        </a>
                    ))}
                </div>

                {/* Desktop Actions */}
                <div className="hidden lg:flex items-center gap-4">
                    <button className="flex items-center gap-2 text-[15px] font-medium text-text-muted hover:text-navy transition-colors">
                        <Globe size={18} />
                        EN
                    </button>
                    <div className="h-6 w-[1px] bg-border mx-2" />
                    <button className="text-[15px] font-medium text-text-muted hover:text-navy transition-colors">
                        Log in
                    </button>
                    <button className="btn-primary py-2.5">
                        Request Demo
                    </button>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="lg:hidden p-2 text-navy"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-white border-b border-border overflow-hidden"
                    >
                        <div className="px-6 py-8 flex flex-col gap-6">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-lg font-medium text-navy flex items-center justify-between"
                                >
                                    {link.name}
                                    {link.hasDropdown && <ChevronDown size={18} />}
                                </a>
                            ))}
                            <div className="h-[1px] bg-border w-full py-2" />
                            <div className="flex flex-col gap-4">
                                <button className="btn-secondary w-full">Log in</button>
                                <button className="btn-primary w-full">Request Demo</button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
