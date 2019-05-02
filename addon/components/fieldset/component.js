import Component from '@ember/component';
import { next } from '@ember/runloop';
import { A } from '@ember/array';
import { computed } from '@ember-decorators/object';
import { tagName } from '@ember-decorators/component';

/**
 * Groups a number of fields into one larger field
 *
 * ```handlebars
 * TODO
 * ```
 * @public
 */
@tagName('')
export default class Fieldset extends Component {
  /**
   * A registry of all child input components.
   */
  inputRegistry;

  didInsertElement() {
    this.set('inputRegistry', A());
  }

  /**
   * Adds a child input component to the registry.
   *
   * @param {component} child - A child input component to register
   */
  registerInput(child) {
    next(() => {
      this.inputRegistry.pushObject(child);
    });
  }

  /**
     Removes a child input component from the registry
    @param {component} child A child input component to unregister
  */
  unregisterInput(child) {
    this.inputRegistry.removeObject(child);
  }

  @computed('inputRegistry.@each.isErrored')
  get validationError() {
    if (!this.inputRegistry) {
      return null;
    }

    let input = this.inputRegistry.findBy('isErrored', true);

    if (input) {
      return input.validationErrors[0];
    }

    return false;
  }
}
