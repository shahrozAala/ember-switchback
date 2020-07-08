import { modifier } from 'ember-modifier';
import { assert } from '@ember/debug';

let hasDOM = typeof document !== 'undefined';

/**
 * This modifiers captures all clicks on the body and if the click is not inside
 * the element it triggers the passed in action
 *
 * @param {HTMLElement} element - The element that must contain the click to not trigger the action
 */
export default modifier((element, [action]) => {
  if (!hasDOM) {
    return;
  }

  assert('You must pass an action to `on-click-outside`', typeof action === 'function');

  let onClick = event => {
    !element.contains(event.target) ? action(event) : '';
  };

  if ('ontouchstart' in window) {
    document.body.addEventListener('touchstart', onClick, true);
  } else {
    document.body.addEventListener('click', onClick, true);
  }

  return () => {
    if ('ontouchstart' in window) {
      document.body.removeEventListener('touchstart', onClick, true);
    } else {
      document.body.removeEventListener('click', onClick, true);
    }
  };
});
