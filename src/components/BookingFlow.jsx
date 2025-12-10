import { useState } from "react";

const serviceOptions = [
  { id: "intake", label: "New client intake session", duration: "60 minutes", price: 75 },
  { id: "strength", label: "Strength training session", duration: "45 minutes", price: 60 },
  { id: "virtual", label: "Virtual coaching session", duration: "40 minutes", price: 55 },
];

const days = ["Tue", "Wed", "Thu", "Fri"];
const times = ["7:00 AM", "8:30 AM", "12:00 PM", "5:30 PM", "7:00 PM"];

function BookingFlow() {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState(serviceOptions[0]);
  const [selectedDay, setSelectedDay] = useState("Thu");
  const [selectedTime, setSelectedTime] = useState("5:30 PM");
  const [confirmed, setConfirmed] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    goal: "",
  });

  const nextStep = () => step < 4 && setStep(step + 1);
  const prevStep = () => step > 1 && setStep(step - 1);

  const handleConfirm = (e) => {
    e.preventDefault();
    setConfirmed(true);
    setStep(4);
  };

  return (
    <section id="booking" className="border-b border-slate-800 bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-16">

        <div className="mb-10 max-w-xl space-y-3">
          <p className="text-[11px] uppercase tracking-[0.26em] text-sky-400">
            Book a session
          </p>
          <h2 className="text-2xl font-bold text-slate-50 sm:text-3xl">
            Schedule your next training session
          </h2>
        </div>

        {/* Content area only—no sidebar */}
        <div className="max-w-3xl">
          <div className="card-surface rounded-3xl p-6 shadow-xl shadow-black/70">

            <div className="mb-5 flex items-center justify-between">
              <div className="text-[11px] uppercase tracking-[0.22em] text-slate-400">
                Booking
              </div>
              <div className="flex gap-2 text-[11px] text-slate-400">
                <span className={step >= 1 ? "text-sky-400" : ""}>Service</span>
                <span>•</span>
                <span className={step >= 2 ? "text-sky-400" : ""}>Time</span>
                <span>•</span>
                <span className={step >= 3 ? "text-sky-400" : ""}>Details</span>
                <span>•</span>
                <span className={step >= 4 ? "text-emerald-400" : ""}>Confirmed</span>
              </div>
            </div>

            {/* Step 1 Select Service */}
            {step === 1 && (
              <div className="space-y-4 text-xs text-slate-200">
                <h3 className="text-sm font-semibold text-slate-50">Select your session</h3>

                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  {serviceOptions.map((svc) => (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => setSelectedService(svc)}
                      className={`rounded-2xl border px-3 py-3 text-left text-xs transition ${
                        selectedService.id === svc.id
                          ? "border-sky-400 bg-slate-900 text-slate-50"
                          : "border-slate-700 bg-slate-900/60 text-slate-200 hover:border-slate-500"
                      }`}
                    >
                      <div className="font-semibold">{svc.label}</div>
                      <div className="mt-1 text-[11px] text-slate-400">
                        {svc.duration} • ${svc.price}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="text-[11px] text-slate-400">
                    Selected{" "}
                    <span className="font-semibold text-slate-100">
                      {selectedService.label}
                    </span>
                  </div>
                  <button className="btn-primary text-[11px]" onClick={nextStep}>
                    Next choose time
                  </button>
                </div>
              </div>
            )}

            {/* Step 2 Choose Time */}
            {step === 2 && (
              <div className="space-y-4 text-xs text-slate-200">
                <h3 className="text-sm font-semibold text-slate-50">Select your time</h3>

                <div>
                  <p className="mb-1 text-[11px] text-slate-400">Day</p>
                  <div className="flex flex-wrap gap-2">
                    {days.map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setSelectedDay(d)}
                        className={`rounded-full border px-3 py-1.5 text-[11px] ${
                          selectedDay === d
                            ? "border-sky-400 bg-sky-500/15 text-sky-100"
                            : "border-slate-700 bg-slate-900 text-slate-200 hover:border-slate-500"
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-1 text-[11px] text-slate-400">Available times</p>
                  <div className="flex flex-wrap gap-2">
                    {times.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setSelectedTime(t)}
                        className={`rounded-full border px-3 py-1.5 text-[11px] ${
                          selectedTime === t
                            ? "border-sky-400 bg-sky-500/15 text-sky-100"
                            : "border-slate-700 bg-slate-900 text-slate-200 hover:border-slate-500"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <button className="text-[11px] text-slate-400 hover:text-slate-100" onClick={prevStep}>
                    Back
                  </button>
                  <button className="btn-primary text-[11px]" onClick={nextStep}>
                    Next enter details
                  </button>
                </div>
              </div>
            )}

            {/* Step 3 Enter Info */}
            {step === 3 && (
              <form onSubmit={handleConfirm} className="space-y-4 text-xs text-slate-200">
                <h3 className="text-sm font-semibold text-slate-50">Your information</h3>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="text-[11px] text-slate-400">Full name</label>
                    <input
                      required
                      className="input-field mt-1"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                  </div>

                  <div>
                    <label className="text-[11px] text-slate-400">Email</label>
                    <input
                      required
                      type="email"
                      className="input-field mt-1"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                    />
                  </div>

                  <div>
                    <label className="text-[11px] text-slate-400">Mobile number</label>
                    <input
                      required
                      className="input-field mt-1"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                    />
                  </div>

                  <div>
                    <label className="text-[11px] text-slate-400">Training focus</label>
                    <input
                      className="input-field mt-1"
                      value={formData.goal}
                      onChange={(e) =>
                        setFormData({ ...formData, goal: e.target.value })
                      }
                    />
                  </div>
                </div>

                {/* Payment block */}
                <div className="mt-2 rounded-2xl border border-slate-700 bg-slate-950/90 p-3">
                  <p className="text-[11px] font-semibold text-slate-200">Payment information</p>
                  <div className="mt-3 grid gap-2 text-[11px] text-slate-300 sm:grid-cols-4">
                    <input className="input-field h-8 text-[11px]" placeholder="Card number" />
                    <input className="input-field h-8 text-[11px]" placeholder="MM / YY" />
                    <input className="input-field h-8 text-[11px]" placeholder="CVC" />
                    <input className="input-field h-8 text-[11px]" placeholder="ZIP" />
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <button className="text-[11px] text-slate-400 hover:text-slate-100" onClick={prevStep}>
                    Back
                  </button>
                  <button type="submit" className="btn-primary text-[11px]">
                    Confirm session
                  </button>
                </div>
              </form>
            )}

            {/* Step 4 Confirmation */}
            {step === 4 && confirmed && (
              <div className="space-y-4 text-xs text-slate-200">
                <h3 className="text-sm font-semibold text-emerald-300">
                  Your session is confirmed
                </h3>

                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-emerald-500/70 bg-emerald-500/10 p-3">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-emerald-300">
                      Session summary
                    </p>
                    <p className="mt-2">
                      <span className="font-semibold">Service </span>
                      {selectedService.label}
                    </p>
                    <p>
                      <span className="font-semibold">Time </span>
                      {selectedDay} at {selectedTime}
                    </p>
                    <p>
                      <span className="font-semibold">Price </span>${selectedService.price}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-700 bg-slate-950/90 p-3">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-slate-400">
                      Details sent
                    </p>
                    <p className="mt-2 text-[11px] text-slate-300">
                      Confirmation has been emailed to {formData.email}.
                    </p>
                  </div>
                </div>

                <button
                  className="btn-secondary text-[11px]"
                  onClick={() => {
                    setConfirmed(false);
                    setStep(1);
                  }}
                >
                  Book another session
                </button>
              </div>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}

export default BookingFlow;

