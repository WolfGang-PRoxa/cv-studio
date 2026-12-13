export interface Debounced<A extends unknown[]> {
  (...args: A): void;
  /** Exécute tout de suite l'appel en attente (ou un nouvel appel). */
  flush: (...args: A) => void;
  cancel: () => void;
}

/** Appel retardé : seul le dernier d'une série rapprochée a lieu, `delay` ms après. */
export function debounce<A extends unknown[]>(fn: (...args: A) => void, delay: number): Debounced<A> {
  let timer: number | undefined;
  const debounced = ((...args: A) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => fn(...args), delay);
  }) as Debounced<A>;
  debounced.flush = (...args: A) => {
    window.clearTimeout(timer);
    fn(...args);
  };
  debounced.cancel = () => window.clearTimeout(timer);
  return debounced;
}
