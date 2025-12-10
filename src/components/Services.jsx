const services = [
  {
    name: "New client intake session",
    duration: "60 minutes",
    price: "$75",
    outcome: "A full assessment and personalized training plan.",
  },
  {
    name: "Strength training session",
    duration: "45 minutes",
    price: "$60",
    outcome: "Customized strength training focused on your goals.",
  },
  {
    name: "Virtual coaching session",
    duration: "40 minutes",
    price: "$55",
    outcome: "Live coaching from home or while traveling.",
  },
];

function Services() {
  const scrollToBooking = () => {
    const el = document.getElementById("booking");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="services"
      className="border-b border-slate-800 bg-slate-950/80"
    >
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-md space-y-4">
            <p className="text-[11px] uppercase tracking-[0.26em] text-rose-400">
              Services
            </p>
            <h2 className="text-2xl font-bold text-slate-50 sm:text-3xl">
              Personal training sessions tailored to your goals.
            </h2>
            <p className="text-sm text-slate-300">
              Book the session that fits your training plan.
            </p>
          </div>

          <div className="grid flex-1 gap-5 md:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.name}
                className="card-surface flex flex-col rounded-2xl p-4 shadow-xl shadow-black/60"
              >
                <h3 className="text-sm font-semibold text-slate-50">
                  {service.name}
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  {service.duration} • {service.price}
                </p>
                <p className="mt-3 flex-1 text-xs text-slate-300">
                  {service.outcome}
                </p>
                <button
                  className="btn-secondary mt-4 text-xs"
                  onClick={scrollToBooking}
                >
                  Book this session
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;

