function Hero() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-[80vh] flex items-center bg-cover bg-center bg-no-repeat hero-bg"
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative mx-auto max-w-6xl px-4 py-24">
        
        <div className="badge mb-6">
          <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
          <span className="uppercase tracking-[0.22em] text-xs">
            Personal Training in Detroit
          </span>
        </div>

        <h1 className="text-4xl font-black sm:text-5xl md:text-6xl text-white max-w-3xl leading-tight">
          Train smarter.{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-rose-300 to-sky-300">
            Book faster.
          </span>
        </h1>

        <p className="mt-4 max-w-xl text-base text-gray-200">
          Strength training and one-to-one coaching built around your goals.
          Book sessions online and get started.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <button className="btn-primary" onClick={() => scrollTo("booking")}>
            Book a session
          </button>

          <button className="btn-secondary" onClick={() => scrollTo("services")}>
            View services
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
