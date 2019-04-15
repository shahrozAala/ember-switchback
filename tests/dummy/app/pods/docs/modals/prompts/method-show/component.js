import Component from 'sparkles-component';
import { action } from '@ember-decorators/object';
import { inject as service } from '@ember-decorators/service';

// BEGIN-SNIPPET prompts-method-show.js
export default class PromptsMethodShowComponent extends Component {
  @service prompt;

  @action
  async showPrompt() {
    try {
      await this.prompt.show('prompt-content', undefined, {
        minWidth: 20,
        maxWidth: 30,
      });
    } catch (error) {
      return;
    }
  }
}
// END-SNIPPET
