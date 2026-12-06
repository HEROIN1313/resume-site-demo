import { useEffect, useState } from 'react';

function Footer() {
  const [browserInfo, setBrowserInfo] = useState(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const storageKey = 'resume.browserInfo';
      const info = {
        'User-Agent': navigator.userAgent,
        'Платформа': navigator.platform,
        'Постачальник браузера': navigator.vendor,
        'Мови браузера': navigator.languages.join(', '),
      };
      const browserHints = navigator.userAgentData;
      if (browserHints) {
        info['Бренди браузера'] = browserHints.brands.map(({ brand, version }) => brand + ' ' + version).join(', ');
        info['ОС за Client Hints'] = browserHints.platform;
        info['Мобільний браузер'] = browserHints.mobile ? 'так' : 'ні';
      }

      try {
        localStorage.setItem(storageKey, JSON.stringify(info));
        setBrowserInfo(JSON.parse(localStorage.getItem(storageKey)));
      } catch {
        setBrowserInfo({});
      }
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <footer className="text-center text-sm text-slate-600 py-4 dark:text-slate-300">
      <p>Навчальний проєкт. Створено за допомогою React та Vite.</p>
      <h2 className="mt-3 font-semibold text-slate-900 dark:text-slate-100">
        Відомості про браузер та ОС
      </h2>
      {browserInfo && (
        <ul className="mt-1 space-y-1 wrap-anywhere">
          {Object.entries(browserInfo).map(([label, value]) => (
            <li key={label}>{label}: {value || 'немає даних'}</li>
          ))}
          {Object.keys(browserInfo).length === 0 && <li>Сховище браузера недоступне.</li>}
        </ul>
      )}
    </footer>
  );
}

export default Footer;
