import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

// BEGIN-SNIPPET select-argument-size.js
export default class SelectArgumentSizeComponent extends Component {
  @tracked value = '';
}
// END-SNIPPET
