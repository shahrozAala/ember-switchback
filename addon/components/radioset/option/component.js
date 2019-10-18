import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { guidFor } from '@ember/object/internals';
import { action } from '@ember/object';

/**
 * Adds an option to Radioset.
 *
 * @public
 */
export default class RadiosetOption extends Component {
  id = `${guidFor(this)}--radio`;

  @tracked tabindex = '-1';

  @action
  onDidInsert() {
    if (this.args.registerOption) {
      this.args.registerOption(this);
    }
  }

  willDestroy() {
    super.willDestroy(...arguments);

    if (this.args.unregisterOption) {
      this.args.unregisterOption(this);
    }
  }

  get isSelected() {
    return this.args.value === this.args.radiosetValue;
  }

  /**
   * Updates the value of the Radioset if this option or the
   * parent Radioset is not disabled.
   */
  @action
  select() {
    if (this.args.disabled || this.args.radiosetDisabled) {
      return;
    }

    if (this.args.onChange) {
      this.args.onChange(this.args.value);
    }
  }

  /**
   * Handles key presses so space selects this option.
   *
   * @param {event} event - The key press event
   */
  @action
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
