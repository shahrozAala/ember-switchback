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
export default class TextInput extends FormInput {}
