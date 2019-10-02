import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

// BEGIN-SNIPPET form-basic-usage.js
export default class CheckboxBasicUsageComponent extends Component {
  @tracked value = true;
}
// END-SNIPPET
