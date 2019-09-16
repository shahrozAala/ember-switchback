import Component, { tracked } from 'sparkles-component';
import { guidFor } from '@ember/object/internals';

/**
 * Adds a star to Rating Input.
 *
 * @public
 */
export default class Star extends Component {
  id = `${guidFor(this)}--star`;

  /**
   * Compares the currently set rating against this star's value and returns full or empty
   * which controls which star svg is rendered in the template
   */
  @tracked('args')
  get fill() {
    return this.args.value <= this.args.currentValue ? 'full' : 'empty';
  }
}
