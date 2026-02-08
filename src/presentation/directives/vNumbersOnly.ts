import type { Directive } from 'vue';

/**
 * Custom Vue directive to restrict input to numbers from 1 to 9.
 * Useful for Sudoku cell inputs to prevent invalid characters and zero.
 * * @example
 * <input v-numbers-only />
 */
export const vNumbersOnly: Directive = {
  /**
   * Binds keydown event listener to the element to intercept and validate input.
   * @param {HTMLInputElement} el - The input element the directive is bound to.
   */
  mounted(el: HTMLInputElement) {
    el.addEventListener('keydown', (event: KeyboardEvent) => {
      const allowedKeys = ['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'];
      const isNumber = /^[1-9]$/.test(event.key);

      if (!isNumber && !allowedKeys.includes(event.key)) {
        event.preventDefault();
      }
    });
  }
};