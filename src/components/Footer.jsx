function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-[11px] text-slate-400 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold text-slate-100">
            Peak Form Fitness
          </p>
          <p>
            Personal training studio with online booking and reminders.
          </p>
        </div>
        <div className="space-y-1">
          <p>
            Book one to one training, virtual sessions, and intake consultations directly on the
            site.
          </p>
          <p className="text-[10px] text-slate-600">
            © Peak Form Fitness
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

