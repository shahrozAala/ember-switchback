import { action } from '@ember-decorators/object';

import Component from '@ember/component';

// BEGIN-SNIPPET button-basic-usage.js
export default class ButtonBasicUsageComponent extends Component {
  @action
  saveChanges() {
    window.alert('Saving changes');
  }
}
// END-SNIPPET
