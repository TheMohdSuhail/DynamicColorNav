export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8 px-4">
      <div className="space-y-4 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[var(--theme-primary)] drop-shadow-sm">
          Empowering Your Digital Future
        </h1>
        <p className="text-xl text-[var(--foreground)] opacity-80 max-w-2xl mx-auto leading-relaxed">
          We are a leading provider of innovative software solutions, transforming businesses through technology.
        </p>
      </div>

      <div className="flex gap-4 mt-8">
        <button className="px-6 py-3 rounded-full bg-[var(--theme-primary)] text-[var(--theme-primary-foreground)] font-bold text-lg shadow-lg hover:scale-105 transition-transform duration-200">
          Get Started
        </button>
        <button className="px-6 py-3 rounded-full border-2 border-[var(--theme-primary)] text-[var(--theme-primary)] font-bold text-lg hover:bg-[var(--theme-primary)] hover:text-[var(--theme-primary-foreground)] transition-colors duration-200">
          Learn More
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl mt-16 text-left">
        {[
          { title: "Innovation", desc: "Cutting-edge technologies driving growth." },
          { title: "Scalability", desc: "Systems designed to grow with your business." },
          { title: "Security", desc: "Enterprise-grade protection for your data." },
        ].map((feature, i) => (
          <div key={i} className="p-6 rounded-2xl bg-[var(--theme-primary)]/5 border border-[var(--theme-primary)]/10 hover:border-[var(--theme-primary)]/30 transition-colors">
            <h3 className="text-xl font-bold mb-2 text-[var(--theme-primary)]">{feature.title}</h3>
            <p className="opacity-70">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
