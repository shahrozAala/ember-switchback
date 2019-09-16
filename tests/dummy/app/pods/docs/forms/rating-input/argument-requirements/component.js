import Component, { tracked } from 'sparkles-component';

// BEGIN-SNIPPET rating-input-basic-usage.js
export default class RatingInputBasicUsageComponent extends Component {
  @tracked value = 0;

  updateValue(value) {
    this.value = value;
  }
}
// END-SNIPPET
