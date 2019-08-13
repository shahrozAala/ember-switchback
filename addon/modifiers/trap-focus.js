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

  let keydown = event => {
    if (event.which === TAB) {
      const tabables = getTabableElements(element);
      const activeElementPosition = tabables.indexOf(document.activeElement) + 1;

      // Handle Tab at end of element
      if (activeElementPosition === tabables.length) {
        event.preventDefault();
        const element = tabables[0];

        if (element) {
          element.focus();
        }
      }

      // Handle Shift + Tab at start of element
      if (activeElementPosition === 1 && event.shiftKey) {
        event.preventDefault();
        const element = tabables.pop();

        if (element) {
          element.focus();
        }
      }
    }
  };

  element.addEventListener('keydown', keydown);

  return isRemoving => {
    if (isRemoving) {
      element.removeEventListener('keydown', keydown);
    }
  };
});
