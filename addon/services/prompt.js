import Service from '@ember/service';
import { Promise as EmberPromise } from 'rsvp';
import { A } from '@ember/array';
import { tracked } from '@glimmer/tracking';

export default class PromptService extends Service {
  /**
   * A list of all the open prompts
   * @private
   **/
  @tracked registry = A();

  /**
   * Shows a prompt to the user and returns a promise. The promise can get resolved or rejected depending on how the user close the modal. It is up to the prompt component to choose what causes a sucessful resolve or a rejection.
   * @param {string} component - The name of the component to render inside the modal
   * @param {any} data - This will be set as the model argument on the prompt component
   * @param {object} options - Any options that should be applied to the modal
   * @property {object} options.maxWidth
   * @property {object} options.minWidth
   * @property {object} options.padding
   **/
  show(component, data, options) {
    let accept, cancel;
    let promise = new EmberPromise(resolve => {
      accept = (...response) => {
        this.removeFromRegistry(prompt);
        resolve({ status: 'resolved', response: response });
      };

      cancel = (...response) => {
        this.removeFromRegistry(prompt);
        resolve({ status: 'rejected', response: response });
      };
    });

    this.addToRegistry({ component, data, options, accept, cancel });

    return promise;
  }

  /**
   * Shows a window asking a polar question.
   * @param {object} data - The content for the prompt
   * @property {string} data.title - Heading you want to show.
   * @property {string} data.[description] - Description to show below the heading.
   * @property {object} data.accept - Describes the accept button
   * @property {string} data.accept.label - Label of the accept button
   * @property {string} data.accept.[variant=default] - Variant of the accept button
   * @property {object} data.cancel - Describes the cancel button
   * @property {string} data.cancel.label - Label of the cancel button
   * @property {string} data.cancel.[variant=default] - Variant of the cancel button
   * @param {object} options - Any options that should be applied to the modal
   * @property {object} options.maxWidth
   * @property {object} options.minWidth
   * @property {object} options.padding
   */
  question(data, options) {
    return this.show('layout/modal/question', data, options);
  }

  /**
   * Shows a window informing the user of information they need to know.
   * @param {object} data - The content for the prompt
   * @property {string} data.title - Heading you want to show.
   * @property {string} data.[description] - Description to show below the heading.
   * @property {object} data.close - Describes the close button
   * @property {string} data.close.label - Label of the close button
   * @property {string} data.close.[variant=default] - Variant of the close button
   * @param {object} options - Any options that should be applied to the modal
   * @property {object} options.maxWidth
   * @property {object} options.minWidth
   * @property {object} options.padding
   */
  inform(data, options) {
    return this.show('layout/modal/inform', data, options);
  }

  /**
   * Adds a prompt to the registry
   * @param {object} prompt - The prompt to add
   * @private
   */
  removeFromRegistry(prompt) {
    let newRegistry = [...this.registry];
    newRegistry.splice(newRegistry.indexOf(prompt), 1);
    this.set('registry', newRegistry);
  }

  /**
   * Removes a prompt to the registry
   * @param {object} prompt - The prompt to remove
   * @private
   */
  addToRegistry(prompt) {
    let newRegistry = [...this.registry, prompt];
    this.set('registry', newRegistry);
  }
}
