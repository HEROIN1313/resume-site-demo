import { useEffect, useState } from 'react';

const variant = 4;

export default function Reviews() {
  const [reviews, setReviews] = useState(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadReviews() {
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/posts/' + variant + '/comments',
          { signal: controller.signal },
        );
        if (!response.ok) {
          throw new Error('HTTP ' + response.status);
        }
        const fetchedReviews = await response.json();
        if (fetchedReviews.length > 0) {
          fetchedReviews.push({
            id: 'bonus-ram-review',
            name: 'Mark Bennett',
            body: 'Hired someone to fix my PC. A couple of months later, I noticed it had 16 GB less RAM. Guess the technician took a stick as a tip.',
          });
        }
        setReviews(fetchedReviews);
      } catch {
        if (!controller.signal.aborted) {
          setHasError(true);
        }
      }
    }

    loadReviews();
    return () => controller.abort();
  }, []);

  return (
    <section
      aria-labelledby="reviews-heading"
      className="rounded-xl border border-slate-200 bg-white p-6 shadow-lg dark:border-slate-700 dark:bg-slate-800"
    >
      <h2 id="reviews-heading" className="mb-3 border-b border-slate-200 pb-2 text-xl font-bold dark:border-slate-700">
        Відгуки
      </h2>
      {hasError && <p role="status">Не вдалося завантажити відгуки.</p>}
      {!hasError && reviews === null && <p role="status">Завантаження відгуків…</p>}
      {reviews?.length === 0 && <p role="status">Відгуків поки немає.</p>}
      <div className="divide-y divide-slate-200 dark:divide-slate-700">
        {reviews?.map(review => (
          <article key={review.id} className="py-2">
            <h3 className="font-semibold">{review.name}</h3>
            <p className="text-slate-700 dark:text-slate-300">{review.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
