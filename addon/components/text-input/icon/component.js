import Component from '@glimmer/component';
import { action } from '@ember/object';

/**
 * Adds an icon to TextInput.
 *
 * ```handlebars
 * <TextInput
 *  @value={{this.value}}
 *  @onChange={{fn (mut this.value)}} as |i|>
 *  <i.Icon>
 *    <svg>
 *  </i.Icon>
 * </TextInput>
 * ```
 * @public
 */
export default class TextInputIcon extends Component {
  @action
  focusInput() {
    let input = document.getElementById(this.args.inputId);

    if (input) {
      input.focus();
    }
  }
}
