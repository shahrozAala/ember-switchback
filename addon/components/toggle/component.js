import FormInput from '../form-input/component';
import { tracked } from 'sparkles-component';

const SPACEBAR_CODE = 32;

/**
 * A native-style interface toggle.
 *
 * It can be used as part of a form or it can trigger an update
 * on its own when passed an onChange action
 *
 * ```handlebars
 * <Toggle @value={{this.value}}>
 *   This label will appear on the right side of the toggle
 * </Toggle>
 *
 * <Toggle
 *   @value={{this.value}}
 *   @onChange={{perform this.saveTask}}>
 *   This label will appear on the right side of the toggle
 * </Toggle>
 *
 * <Toggle
 *   @value={{this.value}}
 *   @onChange={{perform this.saveTask}}
 *   @reverseLayout={{true}}
 *   @class="custom-class">
 *   This label will appear on the left side of the toggle
 * </Toggle>
 * ```
 * @public
 */
export default class Toggle extends FormInput {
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

    return 'false';
  }

  /**
   * Updates the value of the toggle
   *
   * @param {closure-action} update - Method that mutates the value to a new one
   */
  toggleSelect(update) {
    if (this.args.disabled) {
      return;
    }

    // This ensures a falsy undefined value goes to true on click
    let value = typeof this.args.value === 'boolean' ? !this.args.value : true;

    // only call the update function if no onChange action is provided
    if (this.args.onChange) {
      this.args.onChange(value);
    } else {
      update(value);
    }
  }

  /**
   * Handles key press events. Space changes value.
   *
   * @param {closure-action} update - Method that mutates the value to a new one
   * @param {event} event - The key press event
   */
  onKeyDown(update, event) {
    if (event.keyCode === SPACEBAR_CODE) {
      event.preventDefault();
      this.toggleSelect(update);
    }
  }
}
