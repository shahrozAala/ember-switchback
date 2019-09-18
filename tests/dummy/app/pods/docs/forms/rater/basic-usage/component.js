import Component, { tracked } from 'sparkles-component';

// BEGIN-SNIPPET rater-basic-usage.js
export default class RaterBasicUsageComponent extends Component {
  @tracked value = 0;

  updateValue(value) {
    this.value = value;
  }
}
// END-SNIPPET
