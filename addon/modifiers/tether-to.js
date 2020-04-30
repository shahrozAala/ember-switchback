import { modifier } from 'ember-modifier';
import { createPopper } from '@popperjs/core/lib/popper-lite';

let hasDOM = typeof document !== 'undefined';

/**
 * Positions an element relative to another element
 *
 * @param {DOMElement} relativeToElement - The element to position relative to
 * @param {string} [align=left] - On which side of the element to align
 */
export default modifier(
  (element, [target], { placement = 'bottom', strategy = 'absolute', modifiers = [] }) => {
    if (!hasDOM) {
      return;
    }

    let targetElement = typeof target === 'string' ? document.querySelector(target) : target;
    let popper = createPopper(targetElement, element, {
      placement,
      strategy,
      modifiers,
    });

    return () => popper.destroy();
  },
);
