/** @documenter esdoc */

import Component, { tracked } from 'sparkles-component';
import { assert } from '@ember/debug';

/**
 * A component that displays a star rating.
 *
 * ```handlebars
 * <Rating />
 * ```
 * @public
 */
export default class Rating extends Component {
  @tracked('args')
  get percent() {
    assert('<Rating /> requires @rating to be a number.', typeof this.args.rating === 'number');
    assert(
      '<Rating /> requires @rating to be between 0 and 5.',
      this.args.rating <= 6 && this.args.rating >= 0,
    );

    // Rounds number to nearest half
    const rounded = Math.round(this.args.rating * 2) / 2;

    return (rounded / 5) * 100;
  }
}
