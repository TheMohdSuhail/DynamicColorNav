import { Globe, Smartphone, Cloud, Cpu, Shield, Palette } from 'lucide-react';

export default function Services() {
    const services = [
        {
            title: "Web Development",
            desc: "Custom websites and web applications built with modern frameworks like Next.js and React.",
            icon: <Globe className="w-8 h-8 text-[var(--theme-primary)]" />
        },
        {
            title: "Mobile Apps",
            desc: "Native and cross-platform mobile solutions for iOS and Android devices.",
            icon: <Smartphone className="w-8 h-8 text-[var(--theme-primary)]" />
        },
        {
            title: "Cloud Solutions",
            desc: "Scalable cloud infrastructure design, migration, and management services.",
            icon: <Cloud className="w-8 h-8 text-[var(--theme-primary)]" />
        },
        {
            title: "AI Integration",
            desc: "Leveraging machine learning and AI to automate processes and gain insights.",
            icon: <Cpu className="w-8 h-8 text-[var(--theme-primary)]" />
        },
        {
            title: "Cybersecurity",
            desc: "Comprehensive security audits and implementation to protect your digital assets.",
            icon: <Shield className="w-8 h-8 text-[var(--theme-primary)]" />
        },
        {
            title: "UI/UX Design",
            desc: "User-centric design creating intuitive and engaging digital experiences.",
            icon: <Palette className="w-8 h-8 text-[var(--theme-primary)]" />
        }
    ];

    return (
        <div className="flex flex-col items-center min-h-[60vh] px-4 py-12">
            <div className="text-center space-y-4 mb-16">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-[var(--theme-primary)]">
                    Comprehensive Tech Services
                </h1>
                <p className="text-lg md:text-xl text-[var(--foreground)] opacity-80 max-w-2xl mx-auto">
                    From concept to deployment, we offer a full suite of services to meet your technological needs.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
                {services.map((service, index) => (
                    <div
                        key={index}
                        className="group p-6 rounded-2xl bg-[var(--background)] border border-[var(--theme-primary)]/20 hover:border-[var(--theme-primary)] hover:shadow-lg hover:shadow-[var(--theme-primary)]/10 transition-all duration-300 flex flex-col items-start"
                    >
                        <div className="flex items-center gap-4 mb-4">
                            <div className="p-3 rounded-full bg-[var(--theme-primary)]/10 group-hover:scale-110 transition-transform duration-300">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold text-[var(--foreground)] group-hover:text-[var(--theme-primary)] transition-colors">
                                {service.title}
                            </h3>
                        </div>
                        <p className="opacity-70 leading-relaxed text-[var(--foreground)]">
                            {service.desc}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
