import makeFunctionalModifier from 'ember-functional-modifiers';
import { assert } from '@ember/debug';

/**
 * This modifiers captures all clicks on the body and if the click is not inside
 * the element it triggers the passed in action
 *
 * @param {HTMLElement} element - The element that must contain the click to not trigger the action
 */
export default makeFunctionalModifier((element, [action]) => {
  assert('You must pass an action to `on-click-outside`', typeof action === 'function');

  let onClick = event => {
    !element.contains(event.target) ? action(event) : '';
  };

  document.body.addEventListener('click', onClick, true);

  return isRemoving => {
    if (isRemoving) {
      document.body.removeEventListener('click', onClick, true);
    }
  };
});
