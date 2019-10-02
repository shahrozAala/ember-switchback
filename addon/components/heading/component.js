/** @documenter esdoc */

import Component from '@glimmer/component';
import { assert } from '@ember/debug';
import { isEmpty } from '@ember/utils';

/**
 * A typographic heading
 *
 * ```handlebars
 *  <Heading @level="2">Heading</Heading>
 * ```
 *
 * @public
 */
export default class Heading extends Component {
  /**
   * Adjusts the tag we use based on the level provided. Defaults to
   * an H2 heading.
   */
  get computedElement() {
    const level = isEmpty(this.args.level) ? 2 : this.args.level;
    assert('Level must be a number between 1 and 6', level > 0 && level < 7);
    return `h${level}`;
  }
}
