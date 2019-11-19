import Component from '@glimmer/component';
import { action } from '@ember/object';

// BEGIN-SNIPPET button-basic-usage.js
export default class ButtonBasicUsageComponent extends Component {
  @action
  saveChanges() {
    window.alert('Saving changes');
  }
}
// END-SNIPPET
