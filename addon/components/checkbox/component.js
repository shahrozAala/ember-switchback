import FormInput from '../form-input/component';
import { tracked } from 'sparkles-component';

/**
 * An checkbox
 *
 * ```handlebars
 * TODO
 * ```
 * @public
 */
export default class Checkbox extends FormInput {
  /**
   * Converts the provided value to an appropriate string to assign to the
   * aria-checked attribute.
   */
  @tracked('args')
  get value() {
    let type = typeof this.args.value;

    if (type === 'boolean') {
      return this.args.value.toString();
    }

    if (type === 'undefined' || type === 'null') {
      return 'false';
    }

    return 'mixed';
  }

  /**
   * Updates the value of the checkbox
   *
   * @param {closure-action} update - Method that mutates the value to a new one
   */
  toggleSelect(update) {
    if (this.args.disabled) {
      return;
    }

    // This ensures an indeterminate value goes to true on click
    let value = typeof this.args.value === 'boolean' ? !this.args.value : true;

    if (this.args.onChange) {
      this.args.onChange(value);
    } else {
      update(value);
    }
  }

  /**
   * Handles key presses so space selects this checkbox.
   *
   * @param {closure-action} update - Method that mutates the value to a new one
   * @param {event} event - The key press event
   */
  onKeyDown(update, event) {
    /* Space */
    if (event.keyCode === 32) {
      event.preventDefault();
      this.toggleSelect(update);
    }
  }
}
