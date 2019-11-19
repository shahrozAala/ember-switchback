import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

// BEGIN-SNIPPET form-basic-usage.js
export default class RadioSetDisabledComponent extends Component {
  @tracked value = 'two';
}
// END-SNIPPET
