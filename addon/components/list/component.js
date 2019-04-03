/** @documenter esdoc */

import Component from 'sparkles-component';
import { assert } from '@ember/debug';

/**
 * Displays a list of items.
 *
 * ```handlebars
 * <List as |l|>
 *  <l.Item>Item 1</l.Item>
 *  <l.Item>Item 2</l.Item>
 * </List>
 * ```
 * @public
 */
export default class List extends Component {
  get computedElement() {
    assert(
      '<List> only supports tagName values of ul or ol.',
      !this.args.tagName || (this.args.tagName === 'ul' || this.args.tagName === 'ol'),
    );
    return this.args.tagName || 'ul';
  }
}
