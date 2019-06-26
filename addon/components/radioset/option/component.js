import Component, { tracked } from 'sparkles-component';
import { guidFor } from '@ember/object/internals';

/**
 * Adds an option to Radioset.
 *
 * @public
 */
export default class RadiosetOption extends Component {
  id = `${guidFor(this)}--radio`;

  @tracked tabindex = '-1';

  didInsertElement() {
    super.didInsertElement(...arguments);

    if (this.args.registerOption) {
      this.args.registerOption(this);
    }
  }

  willDestroyElement() {
    super.willDestroyElement(...arguments);

    if (this.args.unregisterOption) {
      this.args.unregisterOption(this);
    }
  }

  @tracked('args')
  get isSelected() {
    return this.args.value === this.args.radiosetValue;
  }

  /**
   * Updates the value of the Radioset if this option or the
   * parent Radioset is not disabled.
   */
  select() {
    if (this.args.disabled || this.args.radiosetDisabled) {
      return;
    }

    this.args.onChange(this.args.value);
  }

  /**
   * Handles key presses so space selects this option.
   *
   * @param {event} event - The key press event
   */
  onKeyPress(event) {
    if (event.target !== document.getElementById(this.id)) {
      return;
    }

    /* Space */
    if (event.keyCode === 32) {
      event.preventDefault();
      this.select();
    }
  }

  /**
   * Sets focus to this radio. This does not manage the tabindex
   * and should only be called by the parent Radioset component.
   */
  focus() {
    document.getElementById(this.id).focus();
  }
}
