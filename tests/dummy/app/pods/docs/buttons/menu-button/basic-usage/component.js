import Component from '@glimmer/component';
import { action } from '@ember/object';

// BEGIN-SNIPPET menu-button-basic-usage.js
export default class MenuButtonBasicUsageComponent extends Component {
  @action
  action(close) {
    close();
  }
}
// END-SNIPPET
