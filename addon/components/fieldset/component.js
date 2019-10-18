import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { next } from '@ember/runloop';
import { A } from '@ember/array';

/**
 * Fieldset groups together multiple fields into one block of inputs with
 * a single label. This block will only show one validation error at a time.
 *
 * ```handlebars
 * <Fieldset @margin="bottom-1" as |g|>
 *  <g.Row>
 *    <TextInput
 *      @value={{this.number}}
 *      @onChange={{fn (mut this.number)}}
 *      @group={{g}}
 *      @label="Card number"
 *      placeholder="1234 1234 1234 1234" />
 *  </g.Row>
 *  <g.Row>
 *    <TextInput
 *      @value={{this.expiry}}
 *      @onChange={{fn (mut this.expiry)}}
 *      @group={{g}}
 *      @label="Expiry"
 *      placeholder="MM / YY" />
 *    <TextInput
 *      @value={{this.vcc}}
 *      @onChange={{fn (mut this.vcc)}}
 *      @group={{g}}
 *      @label="CVV"
 *      placeholder="CVV" />
 *  </g.Row>
 *  <g.Row>
 *    <Select
 *      @value={{this.country}}
 *      @group={{g}}
 *      @options={{this.options}}
 *      @placeholder="Country" as |option|>
 *      {{option}}
 *    </Select>
 *  </g.Row>
 *  </Fieldset>
 * ```
 * @public
 */
export default class Fieldset extends Component {
  /**
   * A registry of all child input components.
   */
  @tracked inputRegistry = A();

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

  get validationError() {
    if (!this.inputRegistry.length) {
      return null;
    }

    let input = this.inputRegistry.findBy('isErrored', true);

    if (input) {
      return input.validationErrors[0];
    }

    return false;
  }
}
