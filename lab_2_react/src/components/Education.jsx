function Education() {
  return (
    <section className="bg-white p-6 rounded-xl shadow-lg border border-slate-200 hover:shadow-2xl hover:-translate-y-1 transition-[translate,box-shadow] duration-300 dark:bg-slate-800 dark:border-slate-700">
      <h2 className="text-xl font-bold text-slate-900 border-b border-slate-200 pb-2 mb-3 dark:text-slate-100 dark:border-slate-700">
        Освіта
      </h2>
      <article>
        <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
          Навчальна програма з кібербезпеки
        </h3>
        <p className="text-slate-700 mt-1 dark:text-slate-300">
          <strong className="font-semibold text-slate-900 dark:text-slate-100">Спеціальність:</strong> Кібербезпека та захист інформації
        </p>
        <p className="text-slate-500 text-sm mt-1 dark:text-slate-300">
          Навчальні проєкти
        </p>
      </article>
    </section>
  );
}

export default Education;
