import FormInput from '../form-input/component';
import { assert } from '@ember/debug';
import {
  UP_ARROW,
  DOWN_ARROW,
  LEFT_ARROW,
  RIGHT_ARROW,
  HOME,
  END,
} from '@outdoorsyco/ember-switchback/utils/key-codes';

/**
 * A star rating component.
 *
 * ```
 * <RatingInput
 *   @value={{this.rating}}
 *   @onChange={{action updateRating}}
 * />
 * ```
 * @public
 */
export default class RatingInput extends FormInput {
  constructor(args) {
    super(...arguments);
    assert('You must provide an @onChange action to Rating Input', args.onChange);
  }

  /**
   * Captures key events on the input and updates the value appropriately.
   *
   * @param {Event} event - keydown DOM event
   */
  onKeyDown(event) {
    let newRating;
    let currentRating = this.args.value || 0;

    if (typeof currentRating !== 'number') {
      currentRating = 0;
    }

    switch (event.which) {
      case UP_ARROW:
        event.preventDefault();
        newRating = currentRating + 1;
        break;
      case DOWN_ARROW:
        event.preventDefault();
        newRating = currentRating - 1;
        break;
      case RIGHT_ARROW:
        event.preventDefault();
        newRating = currentRating + 1;
        break;
      case LEFT_ARROW:
        event.preventDefault();
        newRating = currentRating - 1;
        break;
      case HOME:
        event.preventDefault();
        newRating = 1;
        break;
      case END:
        event.preventDefault();
        newRating = 5;
        break;
      default:
        return;
    }

    newRating = newRating > 5 ? 5 : newRating;
    newRating = newRating < 0 ? 0 : newRating;

    this.args.onChange(newRating);
  }
}
