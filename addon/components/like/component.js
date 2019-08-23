/** @documenter esdoc */

import { assert } from '@ember/debug';
import { action } from '@ember-decorators/object';
import Component from 'sparkles-component';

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
  constructor(args) {
    super(args);
    assert('<Like/> requires @value to be a boolean', typeof args.value === 'boolean');
  }

  @action
  onLike(value, event) {
    this.args.onLike(value, event);
  }
}
