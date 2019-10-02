import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

// BEGIN-SNIPPET select-argument-disabled.js
export default class SelectArgumentDisabledComponent extends Component {
  @tracked value = 'Canada';
}
// END-SNIPPET
