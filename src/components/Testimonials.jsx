const testimonials = [
  {
    name: "Jordan M",
    role: "Client",
    quote:
      "I booked my first session on my phone in under a minute. The reminders and calendar invite made it easy to follow through.",
  },
  {
    name: "Taylor R",
    role: "Client",
    quote:
      "Seeing the service list and prices on the site helped me commit. I picked a time, paid, and was ready to go.",
  },
  {
    name: "Coach Alex",
    role: "Owner at Peak Form Fitness",
    quote:
      "The site handles booking, payment, and reminders. I spend my time coaching instead of juggling messages.",
  },
];

function Testimonials() {
  return (
    <section
      id="testimonials"
      className="bg-slate-950/90"
    >
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="mb-8 max-w-xl">
          <p className="text-[11px] uppercase tracking-[0.26em] text-slate-400">
            Client reviews
          </p>
          <h2 className="mt-2 text-2xl font-bold text-slate-50 sm:text-3xl">
            What clients are saying.
          </h2>
          <p className="mt-3 text-sm text-slate-300">
            Real feedback from clients who train at Peak Form Fitness.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="card-surface flex flex-col rounded-2xl p-4 shadow-xl shadow-black/70"
            >
              <p className="text-xs text-slate-200">&ldquo;{t.quote}&rdquo;</p>
              <figcaption className="mt-3 text-[11px] text-slate-400">
                <span className="font-semibold text-slate-100">{t.name}</span>{" "}
                <span>• {t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;


