import FormInput from '../form-input/component';
import { action } from '@ember/object';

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
  @action
  onChange(event) {
    if (this.args.onChange) {
      this.args.onChange(event.target.value);
    }
  }
}
