import { useEffect, useRef, useState } from 'react';

const contactSessionKey = 'resume.contactShown';
const fieldClass = 'w-full rounded-md border border-slate-400 bg-white px-2 py-1.5 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 dark:border-slate-500 dark:bg-slate-900 dark:focus-visible:outline-blue-400';
const buttonClass = 'cursor-pointer rounded-md border border-slate-400 px-3 py-1.5';

export default function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(contactSessionKey) === '1') return;
    } catch {
      // Якщо сховище заблоковане, таймер працює до перезавантаження.
    }
    const timer = setTimeout(() => setIsOpen(true), 60000);
    timerRef.current = timer;
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (isOpen && !dialog.open) {
      dialog.showModal();
      try {
        sessionStorage.setItem(contactSessionKey, '1');
      } catch {
        // Діалог залишається доступним у поточному завантаженні.
      }
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  function openContact() {
    clearTimeout(timerRef.current);
    setIsOpen(true);
  }

  return (
    <>
      <button type="button" onClick={openContact} className={buttonClass + ' inline-flex items-center gap-2 active:bg-slate-200 dark:active:bg-slate-950'}>
        <span aria-hidden="true" className="leading-none [font-family:'Segoe_UI_Symbol',system-ui,sans-serif] [font-variant-emoji:text]">📞︎</span>
        Зворотний зв’язок
      </button>
      <dialog
        ref={dialogRef}
        onClose={() => setIsOpen(false)}
        aria-labelledby="contact-heading"
        className="m-auto max-h-[calc(100%-2rem)] w-[min(420px,calc(100%-2rem))] rounded-xl border border-slate-200 bg-white p-4 text-slate-900 backdrop:bg-slate-950/65 sm:p-5 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
      >
        <h2 id="contact-heading" className="mb-3 text-xl font-bold">Зворотний зв’язок</h2>
        <form
          method="dialog"
          autoComplete="off"
          aria-describedby="contact-note"
          className="space-y-3"
        >
          <p id="contact-note" className="text-sm">Повідомлення з цієї форми не надсилаються.</p>
          <label className="grid gap-1">
            Ім’я
            <input required className={fieldClass} />
          </label>
          <label className="grid gap-1">
            Email
            <input type="email" required className={fieldClass} />
          </label>
          <label className="grid gap-1">
            Номер телефону
            <input type="tel" required className={fieldClass} />
          </label>
          <label className="grid gap-1">
            Повідомлення
            <textarea rows="3" required className={fieldClass} />
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              type="submit"
              className="cursor-pointer rounded-md bg-blue-700 px-3 py-1.5 text-white"
            >
              Перевірити
            </button>
            <button type="button" onClick={() => setIsOpen(false)} className={buttonClass}>
              Закрити
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
