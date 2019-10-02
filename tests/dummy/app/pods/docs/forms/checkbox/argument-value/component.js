import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

// BEGIN-SNIPPET form-argument-value.js
export default class CheckboxArgumentValueComponent extends Component {
  @tracked value = 'foo';
}
// END-SNIPPET
