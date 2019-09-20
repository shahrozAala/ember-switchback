import Component from 'sparkles-component';
import { action } from '@ember-decorators/object';
import { inject as service } from '@ember-decorators/service';

// BEGIN-SNIPPET prompts-method-question.js
export default class PromptsMethodQuestionComponent extends Component {
  @service prompt;

  @action
  async showPrompt() {
    let { status } = await this.prompt.question(
      {
        title: 'Are you sure you want to cancel your vehicle booking?',
        description: 'You won’t be able to undo this.',
        accept: {
          label: 'Cancel Booking',
          variant: 'red-secondary',
        },
        cancel: {
          label: 'Keep Booking',
          // variant: 'optional. Defaults to `default`',
        },
      },
      {
        minWidth: 26,
        maxWidth: 30,
      },
    );

    if (status === 'resolved') {
      // User accepted
    }

    if (status === 'rejected') {
      // User cancelled
    }
  }
}
// END-SNIPPET
