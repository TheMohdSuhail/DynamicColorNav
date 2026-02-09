'use client';

import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin, Mail, ArrowRight } from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-[var(--foreground)] text-[var(--background)] mt-auto relative overflow-hidden">
            {/* Decorative Top Border */}
            <div className="h-1 w-full bg-gradient-to-r from-[var(--theme-primary)] via-white to-[var(--theme-primary)]" />

            {/* DESKTOP LAYOUT (md:block) */}
            <div className="hidden md:block max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-4 gap-8">
                    {/* Column 1: Brand */}
                    <div className="space-y-4">
                        <h2 className="text-2xl font-bold tracking-tight text-[var(--theme-primary)]">Suhail Tech</h2>
                        <p className="opacity-70 text-sm leading-relaxed">
                            Empowering businesses with cutting-edge technology solutions. Your partner in digital transformation.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                                <a key={i} href="#" className="p-2 rounded-full bg-white/10 hover:bg-[var(--theme-primary)] hover:text-[var(--theme-primary-foreground)] transition-all duration-300">
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6 border-b border-[var(--theme-primary)]/30 pb-2 w-fit">Quick Links</h3>
                        <ul className="space-y-3 text-sm opacity-80">
                            {['Home', 'About Us', 'Services', 'Contact'].map((item) => (
                                <li key={item}>
                                    <Link href={`/${item === 'Home' ? '' : item.toLowerCase().replace(' ', '-')}`} className="hover:text-[var(--theme-primary)] hover:translate-x-1 transition-all duration-200 inline-block">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Services */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6 border-b border-[var(--theme-primary)]/30 pb-2 w-fit">Services</h3>
                        <ul className="space-y-3 text-sm opacity-80">
                            {['Web Development', 'Mobile Apps', 'Cloud Solutions', 'AI Integration'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="hover:text-[var(--theme-primary)] hover:translate-x-1 transition-all duration-200 inline-block">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Newsletter */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6 border-b border-[var(--theme-primary)]/30 pb-2 w-fit">Newsletter</h3>
                        <p className="text-sm opacity-70 mb-4">Subscribe to stay updated with latest tech trends.</p>
                        <form className="flex flex-col space-y-3">
                            <input
                                type="email"
                                placeholder="Enter email"
                                className="px-4 py-2 rounded-md bg-white/5 border border-white/10 focus:outline-none focus:border-[var(--theme-primary)] transition-colors"
                            />
                            <button className="px-4 py-2 rounded-md bg-[var(--theme-primary)] text-[var(--theme-primary-foreground)] font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                                Subscribe <ArrowRight className="w-4 h-4" />
                            </button>
                        </form>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-white/10 text-center text-sm opacity-50 flex justify-between items-center">
                    <p>&copy; {currentYear} Suhail Tech Service. All rights reserved.</p>
                    <div className="flex space-x-6">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>

            {/* MOBILE LAYOUT (md:hidden) */}
            <div className="md:hidden py-12 px-6 text-center space-y-8 bg-gradient-to-b from-[var(--foreground)] to-black">
                <div className="space-y-4">
                    <div className="inline-block p-4 rounded-full bg-[var(--theme-primary)]/10 mb-4">
                        <Mail className="w-8 h-8 text-[var(--theme-primary)] mx-auto" />
                    </div>
                    <h2 className="text-3xl font-bold text-[var(--theme-primary)]">Suhail Tech</h2>
                    <p className="text-sm opacity-70 max-w-xs mx-auto">
                        Innovating for your future.
                    </p>
                </div>

                <div className="flex flex-wrap justify-center gap-4 text-sm font-medium">
                    <Link href="/" className="px-4 py-2 rounded-full bg-white/5 hover:bg-[var(--theme-primary)] transition-colors">Home</Link>
                    <Link href="/services" className="px-4 py-2 rounded-full bg-white/5 hover:bg-[var(--theme-primary)] transition-colors">Services</Link>
                    <Link href="/contact" className="px-4 py-2 rounded-full bg-white/5 hover:bg-[var(--theme-primary)] transition-colors">Contact</Link>
                </div>

                <div className="flex justify-center space-x-6">
                    {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                        <a key={i} href="#" className="text-white/60 hover:text-[var(--theme-primary)] hover:scale-125 transition-transform duration-300">
                            <Icon className="w-6 h-6" />
                        </a>
                    ))}
                </div>

                <div className="pt-8 border-t border-white/10 text-xs opacity-40">
                    <p>&copy; {currentYear} Suhail Tech Service.</p>
                    <p className="mt-2">Designed with ❤️</p>
                </div>
            </div>
        </footer>
    );
}
