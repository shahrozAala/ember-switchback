/** @documenter esdoc */

import { assert } from '@ember/debug';
import { action } from '@ember/object';
import Component from '@glimmer/component';

/**
 * A component that allows the user to like something.
 *
 * ```handlebars
 * <Like
 *  @value={{true}}
 *  @onLike={{action "onLike"}}
 *  @count="20">
 * ```
 * @public
 */
export default class Like extends Component {
  constructor(owner, args) {
    super(owner, args);
    assert('<Like/> requires @value to be a boolean', typeof args.value === 'boolean');
  }

  @action
  onLike(value, event) {
    this.args.onLike(value, event);
  }
}
