/** @documenter esdoc */

import Component, { tracked } from 'sparkles-component';

import { guidFor } from '@ember/object/internals';

/**
 * A basic button.
 *
 * If you provide it with a `href` it will use an `<a>` tag while retaining
 * the visual aesthetic of a button. You may also override the tag and use
 * any tag you want.
 *
 * ```handlebars
 * <Button @onClick={{action "continue"}}>
 *  Continue
 * </Button>
 *
 * <Button @href="https://www.outdoorsy.com">
 *   Visit Outdoorsy
 * </Button>
 *
 * <Button @tag="span">
 *   Select
 * </Button>
 * ```
 * @public
 */
export default class Button extends Component {
  /**
   * Calculates the element tag the element should used based on whether
   * it is acting like a button or a link. This does not recompute because
   * the element should not change after the first render.
   */
  get computedElement() {
    return this.args.tagName || this.args.href ? 'a' : 'button';
  }

  /**
   * Set an id to assign to the button, or returns a default one.
  **/
  @tracked('args')
  get id() {
    return this.args.id || `${guidFor(this)}--button`;
  }
}
