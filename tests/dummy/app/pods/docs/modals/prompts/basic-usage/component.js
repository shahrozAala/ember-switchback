import Component from 'sparkles-component';
import { action } from '@ember-decorators/object';
import { inject as service } from '@ember-decorators/service';

// BEGIN-SNIPPET prompts-basic-usage.js
export default class PromptsBasicUsageComponent extends Component {
  @service prompt;

  @action
  async showPrompt() {
    try {
      await this.prompt.show('prompt-content');
    } catch (error) {
      return;
    }
  }
}
// END-SNIPPET
