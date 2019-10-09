import { getRootElement, triggerEvent, find } from '@ember/test-helpers';

/**
 * Moves the mininum button on a range slider to a given point based on
 * percentage (`0` being the minimum value, `100` being the maximum value). Keep
 * in mind that the minimum button cannot be moved past the maximum button.
 *
 *
 * @param {HTMLElement|string} rangeSelector
 * @param {number} percent
 */
export async function moveMinToPercent(rangeSelector, percent) {
  await moveElementToPercent(rangeSelector, '[data-test-min]', percent);
}

/**
 * Moves the maximum button on a range slider to a given point based on
 * percentage (`0` being the minimum value, `100` being the maximum value). Keep
 * in mind that the maximum button cannot be moved past the minimum button.
 *
 * @param {HTMLElement|string} rangeSelector
 * @param {number} percent
 */
export async function moveMaxToPercent(rangeSelector, percent) {
  await moveElementToPercent(rangeSelector, '[data-test-max]', percent);
}

async function moveElementToPercent(rangeSelector, buttonSelector, percent) {
  const rangeElement = find(rangeSelector);
  const buttonElement = rangeElement.querySelector(buttonSelector);
  const [minX, maxX] = getMinMaxCoords(rangeElement);
  const xPercentValue = (maxX - minX) * (percent / 100) + minX;

  await triggerEvent(buttonElement, 'mousedown');

  await triggerEvent(buttonElement, 'mousemove', {
    clientX: xPercentValue,
  });

  await triggerEvent(buttonElement, 'mouseup');
}

function getMinMaxCoords(rangeElement) {
  const rootElement = getRootElement();
  const rangeElementRect = rangeElement.getBoundingClientRect();
  const leftmostPixel =
    getComputedStyle(rootElement).getPropertyValue('position') === 'absolute'
      ? rootElement.getBoundingClientRect().left
      : 0;

  return [leftmostPixel + rangeElementRect.left, leftmostPixel + rangeElementRect.right];
}
