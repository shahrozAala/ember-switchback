import TextInput from '../text-input/component';

/**
 * An textarea
 *
 * ```handlebars
 * <TextareaInput @value={{this.value}} />
 * ```
 * @public
 */
export default class TextareaInput extends TextInput {
  textarea = true;
}
