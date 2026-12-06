import ContactForm from './ContactForm';

function Header({ theme, onToggleTheme }) {
  return (
    <header className="bg-white p-6 rounded-xl shadow-lg border border-slate-200 hover:shadow-2xl hover:-translate-y-1 transition-[translate,box-shadow] duration-300 flex flex-col md:flex-row md:justify-between md:items-start gap-4 dark:bg-slate-800 dark:border-slate-700">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2 dark:text-slate-100">Роман</h1>
        <p className="text-slate-600 dark:text-slate-300">
          Студент спеціальності «Кібербезпека» | Trainee Security Analyst / Web Developer
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={theme === 'dark'}
            onClick={onToggleTheme}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#4d729b] bg-[#31567d] px-3 py-1.5 text-white transition-[background-color,border-color] duration-300 ease-in-out aria-pressed:border-[#526484] aria-pressed:bg-[#101c31] motion-reduce:transition-none"
          >
            <span aria-hidden="true" className="size-5 overflow-hidden text-amber-200 [font-family:'Segoe_UI_Symbol',system-ui,sans-serif]">
              <span className="grid auto-rows-[1.25rem] place-items-center leading-none transition-transform duration-300 ease-in-out group-aria-pressed:-translate-y-1/2 motion-reduce:transition-none">
                <span>☀︎</span>
                <span>☾</span>
              </span>
            </span>
            Нічна тема
          </button>
          <ContactForm />
        </div>
      </div>
      <address className="not-italic text-sm text-slate-600 space-y-1 md:shrink-0 dark:text-slate-300">
        <p>Email: roman@example.com</p>
        <p>GitHub: @roman-resume</p>
      </address>
    </header>
  );
}

export default Header;
