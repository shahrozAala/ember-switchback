import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

// BEGIN-SNIPPET toggle-basic-usage.js
export default class ToggleBasicUsageComponent extends Component {
  @tracked value = true;
}
// END-SNIPPET
