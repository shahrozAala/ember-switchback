import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

// BEGIN-SNIPPET range-basic-usage.js
export default class RangeBasicUsageComponent extends Component {
  @tracked min = 15;
  @tracked max = 75;

  updateValues(value) {
    this.min = value.min;
    this.max = value.max;
  }
}
// END-SNIPPET
