import Service from '@ember/service';
import { Promise as EmberPromise } from 'rsvp';
import { A } from '@ember/array';

export default class PromptService extends Service {
  /**
   * A list of all the open prompts
   * @private
   **/
  registry = A();

  /**
   * Shows a prompt to the user and returns a promise. The promise can get resolved or rejected depending on how the user close the modal. It is up to the prompt component to choose what causes a sucessful resolve or a rejection.
   * @param {string} component - The name of the component to render inside the modal
   * @param {any} data - This will be set as the model argument on the prompt component
   * @param {any} options - Any options that should be applied to the modal
   **/
  show(component, data, options) {
    let accept, cancel;
    let promise = new EmberPromise((resolve, reject) => {
      accept = (...options) => {
        this.registry.removeObject(prompt);
        resolve(...options);
      };

      cancel = (...options) => {
        this.registry.removeObject(prompt);
        reject(...options);
      };
    });

    this.registry.pushObject({ component, data, options, accept, cancel });

    return promise;
  }
}
