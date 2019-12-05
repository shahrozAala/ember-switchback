import FormInput from '../form-input/component';
import { tracked } from '@glimmer/tracking';
import { isEmpty } from '@ember/utils';
import { action } from '@ember/object';

/**
 * An counter
 *
 * ```handlebars
 * <Counter @value={{this.value}} @min="2" @max="10" />
 * ```
 * @public
 */
export default class Counter extends FormInput {
  /**
   * Tracks if the input has focus so we can highlight both the
   * add and subtract buttons to indicate they are active..
   */
  @tracked hasFocus = false;

  get displayValue() {
    return this.args.displayValue ? this.args.displayValue : this.args.value || 0;
  }

  get addIsDisabled() {
    if (isEmpty(this.args.max)) {
      return this.args.disabled;
    }

    let currentValue = parseInt(this.args.value) || 0;
    let max = parseInt(this.args.max);

    return this.args.disabled || currentValue >= max;
  }

  get subtractIsDisabled() {
    if (isEmpty(this.args.min)) {
      return this.args.disabled;
    }

    let currentValue = parseInt(this.args.value) || 0;
    let min = parseInt(this.args.min);

    return this.args.disabled || currentValue <= min;
  }

  /**
   * Subtracts 1 from the value if it doesn't fall below the min.
   */
  @action
  subtract() {
    if (this.args.onChange) {
      let currentValue = parseInt(this.args.value) || 0;
      let newValue = currentValue - 1;
      let setValue = Math.max(newValue, this.args.min || newValue);

      if (this.args.max && this.args.max < setValue) {
        setValue = parseInt(this.args.max);
      }

      this.args.onChange(setValue);
    }
  }

  /**
   * Adds 1 to the value if it doesn't exceed the max.
   */
  @action
  add() {
    if (this.args.onChange) {
      let currentValue = parseInt(this.args.value) || 0;
      let newValue = currentValue + 1;
      let setValue = Math.min(newValue, this.args.max || newValue);

      if (this.args.min && this.args.min > setValue) {
        setValue = parseInt(this.args.min);
      }

      this.args.onChange(setValue);
    }
  }

  /**
   * Sets the value to the one specified
   */
  set(value) {
    if (value && this.args.onChange) {
      this.args.onChange(value);
    }
  }

  @action
  onKeyDown(event) {
    if (this.args.disabled) {
      return;
    }

    switch (event.which) {
      case 38:
        /* UP ARROW */
        event.preventDefault();
        return this.add();
      case 40:
        /* DOWN ARROW */
        event.preventDefault();
        return this.subtract();
      case 39:
        /* RIGHT ARROW */
        event.preventDefault();
        return this.add();
      case 37:
        /* LEFT ARROW */
        event.preventDefault();
        return this.subtract();
      case 36:
        /* HOME */
        event.preventDefault();
        // eslint-disable-next-line ember/classic-decorator-no-classic-methods
        return this.set(this.args.min);
      case 35:
        /* END */
        event.preventDefault();
        // eslint-disable-next-line ember/classic-decorator-no-classic-methods
        return this.set(this.args.max);
    }
  }
}
