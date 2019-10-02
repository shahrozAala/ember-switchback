import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

// BEGIN-SNIPPET range-basic-usage.js
export default class RangeArgumentDisabledComponent extends Component {
  @tracked min = 20;
  @tracked max = 40;

  updateValues(value) {
    this.min = value.min;
    this.max = value.max;
  }
}
// END-SNIPPET
