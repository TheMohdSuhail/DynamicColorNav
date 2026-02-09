import { MapPin, Mail, Phone } from 'lucide-react';

export default function Contact() {
    return (
        <div className="flex flex-col items-center min-h-[60vh] px-4 py-12">
            <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-8">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[var(--theme-primary)] mb-4">
                            Start Your Project
                        </h1>
                        <p className="text-lg md:text-xl text-[var(--foreground)] opacity-80">
                            Ready to transform your business? Get in touch with us today for a free consultation.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-[var(--theme-primary)]/10 text-[var(--theme-primary)]">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-lg">Visit Us</h4>
                                <p className="opacity-70 leading-relaxed">123 Tech Park, Innovation Way<br />Silicon Valley, CA 94000</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-[var(--theme-primary)]/10 text-[var(--theme-primary)]">
                                <Mail className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-lg">Email Us</h4>
                                <p className="opacity-70">hello@techsolutions.com</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full bg-[var(--theme-primary)]/10 text-[var(--theme-primary)]">
                                <Phone className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-lg">Call Us</h4>
                                <p className="opacity-70">+1 (555) 123-4567</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-8 rounded-2xl bg-[var(--foreground)]/5 border border-[var(--foreground)]/10 shadow-sm">
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="firstName" className="block text-sm font-medium mb-1 opacity-80">First Name</label>
                                <input
                                    type="text"
                                    id="firstName"
                                    className="w-full px-4 py-3 rounded-md bg-[var(--background)] border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--theme-primary)] focus:border-transparent transition-shadow"
                                    placeholder="John"
                                />
                            </div>
                            <div>
                                <label htmlFor="lastName" className="block text-sm font-medium mb-1 opacity-80">Last Name</label>
                                <input
                                    type="text"
                                    id="lastName"
                                    className="w-full px-4 py-3 rounded-md bg-[var(--background)] border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--theme-primary)] focus:border-transparent transition-shadow"
                                    placeholder="Doe"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium mb-1 opacity-80">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                className="w-full px-4 py-3 rounded-md bg-[var(--background)] border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--theme-primary)] focus:border-transparent transition-shadow"
                                placeholder="john@example.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="projectType" className="block text-sm font-medium mb-1 opacity-80">Project Type</label>
                            <select
                                id="projectType"
                                className="w-full px-4 py-3 rounded-md bg-[var(--background)] border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--theme-primary)] focus:border-transparent transition-shadow"
                            >
                                <option>Web Development</option>
                                <option>Mobile App</option>
                                <option>Cloud Infrastructure</option>
                                <option>Consulting</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="message" className="block text-sm font-medium mb-1 opacity-80">Message</label>
                            <textarea
                                id="message"
                                rows={4}
                                className="w-full px-4 py-3 rounded-md bg-[var(--background)] border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--theme-primary)] focus:border-transparent transition-shadow resize-none"
                                placeholder="Tell us about your project..."
                            ></textarea>
                        </div>

                        <button
                            type="button"
                            className="w-full py-4 px-4 bg-[var(--theme-primary)] text-[var(--theme-primary-foreground)] rounded-md font-bold shadow-md hover:opacity-90 transition-all hover:scale-[1.02] duration-200"
                        >
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
