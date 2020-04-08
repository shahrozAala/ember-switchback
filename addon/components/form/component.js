import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { A } from '@ember/array';
import { get } from '@ember/object';
import { next } from '@ember/runloop';
import { task } from 'ember-concurrency-decorators';
import fade from 'ember-animated/transitions/fade';

/**
 * A html form that validates the values of all the inputs inside
 * of it, and if the validations passes, submits the content.
 *
 * ```handlebars
 * <Form @onSubmit={{perform this.onSubmit}} as |f|>
 *  <TextInput
 *    @value={{this.name}}
 *    @onChange={{fn (mut this.name)}}
 *    @form={{f}}
 *    @requirements={{hash required=true}} />
 *  <Button
 *    @variant="brand-primary"
 *    @loading={{f.isLoading}}
 *    @type="submit">
 *    Save Changes
 *  </Button>
 * </Form>
 * ```
 * @public
 */
export default class Form extends Component {
  fadeTransition = fade;

  /**
   * Hold the error returned from the onSubmit action
   */
  @tracked onSubmitError;

  /**
   * A registry of all child input components.
   */
  @tracked inputRegistry = [];

  /**
   * Adds a child input component to the registry.
   *
   * @param {component} child - A child input component to register
   */
  registerInput(child) {
    next(() => {
      this.inputRegistry = [...this.inputRegistry, child];
    });
  }

  /**
     Removes a child input component from the registry
    @param {component} child A child input component to unregister
  */
  unregisterInput(child) {
    next(() => {
      this.inputRegistry = A([...this.inputRegistry]).removeObject(child);
    });
  }

  /**
   * Action that is called when the form is submitted. If none of the child components have any errors then it calls the onSubmit action.
   *
   * @param {event} event The event that triggered the form submission
   */
  @task()
  onSubmit = function*(event) {
    if (event && event.preventDefault) {
      event.preventDefault();
    }

    let invalidInput = A(this.inputRegistry).findBy('isInvalid', true);

    if (invalidInput) {
      yield this.inputRegistry.setEach('isTouched', true);
      invalidInput.focus();
      return;
    }

    this.onSubmitError = null;

    try {
      yield this.args.onSubmit(...arguments);

      /**
       * This resets the form so it can be reused without error
       * messages immediately showing up when all the fields are
       * reset to empty.
       */
      yield this.inputRegistry.setEach('isTouched', false);
    } catch (error) {
      if (error.name !== 'FormSubmit') {
        throw error;
      }

      this.onSubmitError = get(error, 'message');

      next(this, function() {
        let errorElement = document.querySelector('[data-form-error]');

        if (errorElement) {
          errorElement.scrollIntoView({
            behavior: 'smooth',
          });
        }
      });
    }
  };
}
