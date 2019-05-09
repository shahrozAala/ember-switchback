import makeFunctionalModifier from 'ember-functional-modifiers';
import ResizeObserver from 'resize-observer-polyfill';

export const REM_MULTIPLIER = parseInt(window.getComputedStyle(document.body).fontSize);

/**
 * Creates an observer that watches the element for resizes and sets a data attribute
 * to true or false based on the bounds passed in.
 *
 * @param {HTMLElement} element - The element that should have a min size
 * @param {options[]} options - Array of positional params
 * @param {string} options[0] - The attribute to set and update
 * @param {number} options[1] - The min width in rems to set attribute to true
 * @param {number} [options[2]] - The min width in rems to set attribute to false
 *
 */
export default makeFunctionalModifier(
  (element, [attribute, lowerBound, upperBound = lowerBound]) => {
    /**
     * We need to update the data attribute as soon as possible so it is updated
     * before any animations are done playing else there may be a pop. We also need
     * to remove the padding from the width because the contentRect from the
     * resizeObserver doesn't include it.
     */
    updateAttribute({ element, attribute, lowerBound, upperBound });

    const resizeObserver = new ResizeObserver(() => {
      updateAttribute({ element, attribute, lowerBound, upperBound });
    });

    resizeObserver.observe(element);

    /**
     * teardown the ResizeObserver
     * https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver/unobserve
     */
    return () => resizeObserver.unobserve(element);
  },
);

/**
 * Sets a data attribute to true or false based on the *inner* width of the element.
 * Two bounds are provided to ensure that if styling changes the width when the
 * data attribute is set to true it doesn't then re-trigger the observer causing
 * it to get reset to false.
 *
 * @param {object} options - Array of positional params
 * @param {number} options.element - The element to update
 * @param {string} options.attribute - The attribute to set and update
 * @param {number} options.lowerBound - The min width in rems to set attribute to true
 * @param {number} options.upperBound - The min width in rems to set attribute to false
 */
function updateAttribute({ element, attribute, lowerBound, upperBound }) {
  const windowWidth = window.innerWidth;
  const width = getOuterWidth(element);

  if (width === windowWidth && width < lowerBound * REM_MULTIPLIER) {
    element.setAttribute(attribute, 'true');
  } else if (width > upperBound * REM_MULTIPLIER) {
    element.setAttribute(attribute, 'false');
  }
}

/**
 * Calculates the outer width of an element which includes all padding and margin.
 *
 * @param {HTMLElement} element - The element to calculate the width for
 */
function getOuterWidth(element) {
  const computedStyles = window.getComputedStyle(element);
  const width =
    parseInt(computedStyles.width) +
    parseInt(computedStyles.marginLeft) +
    parseInt(computedStyles.marginRight);

  return width;
}
