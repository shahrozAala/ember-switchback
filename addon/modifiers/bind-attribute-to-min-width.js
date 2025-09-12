import { modifier } from 'ember-modifier';
import { schedule } from '@ember/runloop';

function bindAttributeToMinWidth(element, _, { attribute }) {
  const updateAttribute = () => {
    // A 1px tolerance is added to account for sub-pixel rendering differences
    // across browsers.
    const value = element.scrollWidth > element.clientWidth + 1;
    element.setAttribute(attribute, String(value));
  };

  const resizeObserver = new ResizeObserver(updateAttribute);
  resizeObserver.observe(element);
  // Also observe the children for content changes
  Array.from(element.children).forEach(child => resizeObserver.observe(child));


  window.addEventListener('resize', updateAttribute);

  schedule('afterRender', this, updateAttribute);

  return () => {
    resizeObserver.disconnect();
    window.removeEventListener('resize', updateAttribute);
  };
}

export default modifier(bindAttributeToMinWidth);