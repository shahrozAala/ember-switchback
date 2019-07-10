import Component from 'sparkles-component';

/**
 * Adds an icon to TextInput.
 *
 * ```handlebars
 * <TextInput @value={{this.value}} as |i|>
 *  <i.Icon>
 *    <svg>
 *  </i.Icon>
 * </TextInput>
 * ```
 * @public
 */
export default class TextInputIcon extends Component {
  focusInput() {
    let input = document.getElementById(this.args.inputId);

    if (input) {
      input.focus();
    }
  }
}
