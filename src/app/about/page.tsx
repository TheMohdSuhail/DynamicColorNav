import { Zap, Heart, Star, Users } from 'lucide-react';

export default function About() {
    const values = [
        { text: "Innovation in every line of code.", icon: Zap },
        { text: "Integrity in all our dealings.", icon: Heart },
        { text: "Excellence as our standard.", icon: Star },
        { text: "Customer success is our success.", icon: Users }
    ];

    return (
        <div className="flex flex-col items-center min-h-[60vh] px-4 py-12">
            <div className="w-full max-w-4xl space-y-12">
                <div className="text-center space-y-4">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[var(--theme-primary)]">
                        Our Mission & Vision
                    </h1>
                    <p className="text-lg md:text-xl text-[var(--foreground)] opacity-80 max-w-2xl mx-auto">
                        Founded in 2024 to bridge the gap between complex business needs and elegant technology solutions.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                    <div className="space-y-6">
                        <h2 className="text-2xl md:text-3xl font-bold text-[var(--foreground)]">Why We Exist</h2>
                        <p className="leading-relaxed opacity-80 text-lg">
                            In a rapidly evolving digital landscape, businesses need more than just code—they need strategic partners. We exist to provide the technical expertise and visionary thinking that propels our clients forward.
                        </p>
                        <p className="leading-relaxed opacity-80 text-lg">
                            Our team of expert engineers and designers works tirelessly to deliver products that are not only functional but also delightful to use.
                        </p>
                    </div>
                    <div className="bg-[var(--theme-primary)]/10 p-8 rounded-2xl border border-[var(--theme-primary)]/20 shadow-sm hover:shadow-md transition-shadow">
                        <h3 className="text-2xl font-bold mb-6 text-[var(--theme-primary)]">Core Values</h3>
                        <ul className="space-y-6">
                            {values.map((item, i) => {
                                const Icon = item.icon;
                                return (
                                    <li key={i} className="flex items-center gap-4 group">
                                        <div className="p-2 rounded-lg bg-[var(--theme-primary)] text-[var(--theme-primary-foreground)] shadow-sm group-hover:scale-110 transition-transform">
                                            <Icon className="w-5 h-5" />
                                        </div>
                                        <span className="font-medium text-lg opacity-90">{item.text}</span>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}
