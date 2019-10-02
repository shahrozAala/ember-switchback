/** @documenter esdoc */

import Component from '@glimmer/component';

/**
 * Wraps content in a frame.
 *
 * ```handlebars
 * <Frame>
 *   content
 * </Frame>
 * ```
 * @public
 */
export default class Frame extends Component {
  get tagName() {
    return this.args.tagName || 'div';
  }
}
