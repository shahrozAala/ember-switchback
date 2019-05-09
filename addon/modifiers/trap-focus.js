import makeFunctionalModifier from 'ember-functional-modifiers';
import getTabableElements from '@outdoorsyco/ember-switchback/utils/get-tabable-elements';
const TAB = 9;

/**
 * This modifiers ensures that the focus cannot leave the element it
 * is applied to when the user presses tab. It also ensures that focus
 * wraps around at the start and end of the element.
 *
 * @param {HTMLElement} element - The element to constrain focus to
 */
export default makeFunctionalModifier(element => {
  element.setAttribute('tabindex', '0');

  let eventListener = element.addEventListener('keydown', event => {
    if (event.which === TAB) {
      const tabbables = getTabableElements(element);
      const activeElementPosition = tabbables.indexOf(document.activeElement) + 1;

      // Handle Tab at end of element
      if (activeElementPosition === tabbables.length) {
        event.preventDefault();
        const element = tabbables[0];

        if (element) {
          element.focus();
        }
      }

      // Handle Shift + Tab at start of element
      if (activeElementPosition === 1 && event.shiftKey) {
        event.preventDefault();
        const element = tabbables.pop();

        if (element) {
          element.focus();
        }
      }
    }
  });

  return () => element.removeEventListener('keydown', eventListener);
});
