import { useState } from "react";

function LeadCapture() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <section
      id="lead-capture"
      className="border-y border-slate-800 bg-slate-950/90"
    >
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-center">
          <div className="space-y-4">
            <p className="text-[11px] uppercase tracking-[0.26em] text-emerald-400">
              Newsletter
            </p>
            <h2 className="text-2xl font-bold text-slate-50 sm:text-3xl">
              Join our training newsletter.
            </h2>
            <p className="text-sm text-slate-300">
              Get simple strength tips, updates, and studio news.
            </p>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-300">
              <li>Short, practical training tips.</li>
              <li>Updates on new programs and small groups.</li>
              <li>Early access to open spots on the calendar.</li>
            </ul>
          </div>

          <div className="card-surface rounded-3xl p-6 shadow-xl shadow-black/70">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs text-slate-200">
                <div>
                  <p className="text-sm font-semibold text-slate-50">
                    Subscribe for updates
                  </p>
                  <p className="mt-1 text-[11px] text-slate-300">
                    Sign up to receive studio news and training tips.
                  </p>
                </div>
                <div>
                  <label className="text-[11px] text-slate-400">
                    Email address
                  </label>
                  <input
                    type="email"
                    required
                    className="input-field mt-1"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn-primary text-[11px]">
                  Join the list
                </button>
                <p className="text-[10px] text-slate-500">
                  You can unsubscribe at any time.
                </p>
              </form>
            ) : (
              <div className="space-y-3 text-sm text-slate-200">
                <p className="text-emerald-300">
                  You’re subscribed.
                </p>
                <p className="text-[11px] text-slate-300">
                  Emails will be sent to {email}.
                </p>
                <button
                  className="btn-secondary text-[11px]"
                  onClick={() => {
                    setSubmitted(false);
                    setEmail("");
                  }}
                >
                  Add another email
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default LeadCapture;

