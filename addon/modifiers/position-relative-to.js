import { modifier } from 'ember-modifier';

let hasDOM = typeof document !== 'undefined';

/**
 * Positions an element relative to another element
 *
 * @param {DOMElement} relativeToElement - The element to position relative to
 * @param {string} [align=left] - On which side of the element to align
 */
export default modifier((element, [relativeToElement], { align = 'left', offset = {} }) => {
  let updatePosition = function() {
    if (!hasDOM) {
      return;
    }

    if (typeof relativeToElement === 'string') {
      relativeToElement = document.querySelector(relativeToElement);
    }

    let targetRect = relativeToElement.getBoundingClientRect();
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    let scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;
    let offsetTop = parseInt(offset.top) || 0;
    let top = targetRect.top + targetRect.height + scrollTop + offsetTop;

    // TODO Ensure the entire element is visible on screen
    switch (align) {
      case 'left': {
        let left = targetRect.left + scrollLeft;
        element.style.setProperty('left', `${left}px`);
        break;
      }
      case 'right': {
        let elementRect = element.getBoundingClientRect();
        let left = targetRect.right + scrollLeft - elementRect.width;
        element.style.setProperty('left', `${left}px`);
        break;
      }
      case 'center': {
        let elementRect = element.getBoundingClientRect();
        let left = targetRect.left + scrollLeft - elementRect.width / 2 + targetRect.width / 2;
        element.style.setProperty('left', `${left}px`);
        break;
      }
    }

    element.style.setProperty('top', `${top}px`);
  }.bind(this);

  updatePosition();
  document.documentElement.addEventListener('resize', updatePosition);

  return () => document.documentElement.removeEventListener('resize', updatePosition);
});
