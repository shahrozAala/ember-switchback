/**
 * Gets all html elements that are capable of receiving focus inside
 * another html element.
 *
 * @param {HTMLElement} element
 * @return {array} elements - Array of DOM elements
 */
export default function getTabableElements(element) {
  const selectors = [
    '*:not([tabindex="-1"])[tabindex]',
    'input:not([disabled])',
    'textarea:not([disabled])',
    'button:not([disabled',
  ];

  return Array.from(element.querySelectorAll(selectors.join(',')));
}
