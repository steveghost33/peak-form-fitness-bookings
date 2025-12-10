function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur border-b border-slate-800">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">

        {/* Brand */}
        <a href="#hero" className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-gradient-to-r from-rose-500 to-red-500 flex items-center justify-center text-white font-bold">
            PF
          </div>

          <div className="flex flex-col leading-tight">
            <span className="font-extrabold text-xl text-white tracking-tight">
              Peak Form Fitness
            </span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-slate-300">
              Personal Training Studio
            </span>
          </div>
        </a>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-10 text-sm text-slate-200">
          <a href="#services" className="hover:text-white">Services</a>
          <a href="#booking" className="hover:text-white">Booking</a>
          <a href="#newsletter" className="hover:text-white">Newsletter</a>
          <a href="#reviews" className="hover:text-white">Reviews</a>
        </nav>

        {/* CTA */}
        <a href="#booking" className="btn-primary text-xs">
          Book a session
        </a>
      </div>
    </header>
  );
}

export default Header;
