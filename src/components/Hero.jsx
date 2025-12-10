function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 pb-16 pt-24 md:flex-row md:items-center md:pb-24 md:pt-28">

        {/* Left side content */}
        <div className="relative max-w-xl space-y-6">

          <div className="badge">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
            <span className="text-[11px] uppercase tracking-[0.22em] text-slate-300">
              Personal training in Detroit
            </span>
          </div>

          <h1 className="text-4xl font-black tracking-tight text-slate-50 sm:text-5xl md:text-6xl">
            Train smarter.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-400 to-sky-400">
              Book faster.
            </span>
          </h1>

          <p className="text-sm text-slate-200 sm:text-base">
            Strength training and one-to-one coaching built around your goals.  
            Book sessions online and get started.
          </p>

          <div className="flex flex-wrap gap-3">
            <button className="btn-primary text-xs" onClick={() => scrollTo("booking")}>
              Book a session
            </button>
            <button className="btn-secondary text-xs" onClick={() => scrollTo("services")}>
              View services
            </button>
          </div>

        </div>

        {/* Right side REMOVED. No booking preview. */}
      </div>
    </section>
  );
}

export default Hero;

