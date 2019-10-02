import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

// BEGIN-SNIPPET rater-basic-usage.js
export default class RaterBasicUsageComponent extends Component {
  @tracked value = 0;

  updateValue(value) {
    this.value = value;
  }
}
// END-SNIPPET
