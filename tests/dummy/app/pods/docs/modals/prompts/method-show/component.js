import Component from 'sparkles-component';
import { action } from '@ember-decorators/object';
import { inject as service } from '@ember-decorators/service';

// BEGIN-SNIPPET prompts-method-show.js
export default class PromptsMethodShowComponent extends Component {
  @service prompt;

  @action
  async showPrompt() {
    let { status, response } = await this.prompt.show('prompt-content', undefined, {
      minWidth: 20,
      maxWidth: 30,
    });

    if (status === 'resolved') {
      // User accepted
      alert(response[0].value);
    }

    if (status === 'rejected') {
      // User cancelled
    }
  }
}
// END-SNIPPET
