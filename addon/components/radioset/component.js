import { tracked } from '@glimmer/tracking';
import FormInput from '../form-input/component';
import { guidFor } from '@ember/object/internals';
import { next } from '@ember/runloop';
import { A } from '@ember/array';
import { action } from '@ember/object';

/**
 * Renders a list of options which the user can select
 * on from.
 *
 * ```handlebars
 * <Radioset @value={{this.value}} as |r|>
 *   <r.Option @value="one">One</r.Option>
 *   <r.Option @value="two">Two</r.Option>
 *   <r.Option @value="three">Three</r.Option>
 * </Radioset>
 * ```
 * @public
 */
export default class Radioset extends FormInput {
  /**
   * Id assigned to the fieldset
   */
  get fieldsetId() {
    return this.args.id || `${guidFor(this)}--fieldset`;
  }

  /**
   * A registry of all option components for this Radioset.
   */
  @tracked optionRegistry = A();

  /**
   * TODO Remove this mess when the ember bug preventing binding directly
   * to focusin and focusout gets fixed.
   *
   * https://github.com/emberjs/ember.js/issues/12676
   */
  @action
  onDidInsert() {
    let fieldset = document.getElementById(this.args.id || this.fieldsetId);
    fieldset.addEventListener('focusin', this.onFocusin);
    fieldset.addEventListener('focusout', this.onFocusout);
  }

  onFocusin = function() {
    this.focusIn.perform();
  }.bind(this);

  onFocusout = function() {
    this.focusOut.perform();
  }.bind(this);

  get element() {
    let id = this.args.id || this.fieldsetId;
    return document.getElementById(id);
  }

  /**
   * Adds a option component to the registry.
   *
   * @param {component} option - A option component to register
   */
  registerOption(option) {
    next(() => {
      if (!this.optionRegistry.length) {
        option.tabindex = '0';
      }

      this.optionRegistry.pushObject(option);
    });
  }

  /**
   * Removes a option component from the registry
   *
   * @param {component} option An option component to unregister
   */
  unregisterOption(option) {
    this.optionRegistry.removeObject(option);
  }

  /**
   * Manages the user navigation side the radiogroup. For a11y reason the
   * entire radioset can only have a single focusable element and you which
   * which element is focusable via arrow key navigation.
   */
  onKeyDown(event) {
    const currentOption = this.optionRegistry.findBy('tabindex', '0');
    const currentIndex = this.optionRegistry.indexOf(currentOption);
    let nextOption;

    if (event.target.nodeName === 'TEXTAREA' || event.target.nodeName === 'INPUT') {
      return;
    }

    /* Down arrow */
    if (event.keyCode === 40) {
      nextOption = this.optionRegistry[currentIndex + 1];

      if (!nextOption) {
        nextOption = this.optionRegistry[0];
      }
    }

    /* Up arrow */
    if (event.keyCode === 38) {
      nextOption = this.optionRegistry[currentIndex - 1];

      if (!nextOption) {
        nextOption = this.optionRegistry[this.optionRegistry.length - 1];
      }
    }

    if (nextOption) {
      event.preventDefault();
      currentOption.tabindex = '-1';
      nextOption.tabindex = '0';
      nextOption.focus();
    }
  }

  updateValue(update, value) {
    if (this.args.onChange) {
      this.args.onChange(value);
    } else {
      update(value);
    }
  }
}
