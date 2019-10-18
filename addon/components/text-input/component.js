import FormInput from '../form-input/component';

/**
 * An text input
 *
 * ```handlebars
 * <TextInput
 *  @value={{this.value}}
 *  @onChange={{fn (mut this.value)}} />
 * ```
 * @public
 */
export default class TextInput extends FormInput {
  onChange(update, event) {
    let value = event.target.value;

    if (this.args.onChange) {
      this.args.onChange(value);
    } else {
      update(value);
    }
  }
}
