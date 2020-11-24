import { modifier } from 'ember-modifier';
import { TAB } from '@outdoorsyco/ember-switchback/utils/key-codes';
import { focusNextElement, focusPreviousElement } from '@outdoorsyco/ember-switchback/utils/focus';

let hasDOM = typeof document !== 'undefined';

/**
 * This modifiers ensures that the focus cannot leave the element it
 * is applied to when the user presses tab. It also ensures that focus
 * wraps around at the start and end of the element.
 *
 * @param {HTMLElement} element - The element to constrain focus to
 */
export default modifier((element, args, { disabled = false }) => {
  if (!hasDOM || disabled) {
    return;
  }

  setElementFocus(element);

  let keydown = event => {
    if (event.which === TAB) {
      event.preventDefault();

      if (event.shiftKey) {
        focusPreviousElement({ scope: element });
      } else {
        focusNextElement({ scope: element });
      }
    }
  };

  element.addEventListener('keydown', keydown);

  return () => {
    element.removeEventListener('keydown', keydown);
  };
});

/**
 * Sets the focus to an element and ensures the window does not scroll
 * while doing so.
 *
 * @param {HTMLElement} element - The element to focus
 */
let setElementFocus = function (element) {
  element.setAttribute('tabindex', '0');

  let x = window.scrollX,
    y = window.scrollY;

  element.focus();
  window.scrollTo(x, y);
};
