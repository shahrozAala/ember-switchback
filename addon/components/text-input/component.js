import FormInput from '../form-input/component';
import { guidFor } from '@ember/object/internals';

/**
 * An text input
 *
 * ```handlebars
 * TODO
 * ```
 * @public
 */
export default class TextInput extends FormInput {
  get datalistId() {
    return `${guidFor(this)}--datalist`;
  }
}
