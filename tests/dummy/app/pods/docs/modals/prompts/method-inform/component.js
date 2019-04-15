import Component from 'sparkles-component';
import { action } from '@ember-decorators/object';
import { inject as service } from '@ember-decorators/service';

// BEGIN-SNIPPET prompts-method-inform.js
export default class PromptsMethodInformComponent extends Component {
  @service prompt;

  @action
  async showPrompt() {
    try {
      await this.prompt.inform(
        {
          title: 'Please remind Tom Dale to check his email to finish the driver setup.',
          // description: 'A description is optional.',
          close: {
            label: 'Close',
            // variant: 'optional. Defaults to `default`',
          },
        },
        {
          minWidth: 26,
          maxWidth: 30,
        },
      );
    } catch (error) {
      return;
    }
  }
}
// END-SNIPPET
