/**
 * @file composables/useDebounce.js
 * @description Composable that return a debounced version of a given function
 * Delays execution until user stops calling it for a specific duration
 */

/**
 * Returns a debounced version of the provided function.
 *
 * @param {Function} fn - The function to debounce
 * @param {number} delay - Delay in milliseconds (default: 400)
 * @returns {Function} Debounced function
 */

function useDebounce(fn, delay = 400) {
  let timer = null;

  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}

export { useDebounce }
