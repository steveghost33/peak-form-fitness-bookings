function Header() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <button
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => scrollToSection("hero")}
        >
          <div className="h-9 w-9 rounded-2xl bg-gradient-to-br from-red-500 via-rose-500 to-sky-500 flex items-center justify-center text-xs font-bold shadow-lg shadow-slate-900/70">
            PF
          </div>
          <div className="leading-tight text-left">
            <div className="text-[11px] uppercase tracking-[0.22em] text-slate-400">
              Peak Form Fitness
            </div>
            <div className="text-xs font-semibold text-slate-50">
              Personal training studio
            </div>
          </div>
        </button>

        <nav className="hidden gap-6 text-xs font-medium text-slate-200 md:flex">
          <button onClick={() => scrollToSection("services")} className="hover:text-white">
            Services
          </button>
          <button onClick={() => scrollToSection("booking")} className="hover:text-white">
            Booking
          </button>
          <button onClick={() => scrollToSection("lead-capture")} className="hover:text-white">
            Newsletter
          </button>
          <button onClick={() => scrollToSection("testimonials")} className="hover:text-white">
            Reviews
          </button>
        </nav>

        <button
          className="hidden rounded-full bg-red-500 px-4 py-2 text-xs font-semibold tracking-wide text-white shadow-md shadow-red-900/60 hover:bg-red-400 md:inline-flex"
          onClick={() => scrollToSection("booking")}
        >
          Book a session
        </button>
      </div>
    </header>
  );
}

export default Header;

