/** @documenter esdoc */

import Component from 'sparkles-component';
import { action } from '@ember-decorators/object';
import { inject as service } from '@ember-decorators/service';
import { task } from 'ember-concurrency-decorators';

/**
 * A private component that implements the dom part of the prompt service.
 *
 * ```handlebars
 *  <Prompt />
 * ```
 * @private
 */
export default class Prompts extends Component {
  @service('prompt') promptService;

  /**
   * Cancels the prompt if the users hit esc or clicked on the overlay
   * @param {object} prompt The prompt instance that is being shown
   * @param {object} options Options from the onClose event
   */
  @action
  onClose(prompt, options) {
    /**
     * If the user accept or cancels the prompt the onClose method still gets
     * called so we want to ignore it in those circumstances.
     */
    if (this.accept.isRunning || this.cancel.isRunning) {
      return;
    }

    if (options.cancelled) {
      prompt.cancel();
    } else {
      prompt.accept();
    }
  }

  /**
   * Accepts the prompt and closes the modal.
   * @param {object} prompt The prompt instance that is being shown
   * @param {object} modal The modal instance that is being shown
   * @param {object} options Any data that the user may want to pass through
   */
  @task
  accept = function*(prompt, modal, ...options) {
    yield modal.close();
    prompt.accept(...options);
  };

  /**
   * Cancels the prompt and closes the modal.
   * @param {object} prompt The prompt instance that is being shown
   * @param {object} modal The modal instance that is being shown
   * @param {object} options Any data that the user may want to pass through
   */
  @task
  cancel = function*(prompt, modal, ...options) {
    yield modal.close();
    prompt.cancel(...options);
  };
}
