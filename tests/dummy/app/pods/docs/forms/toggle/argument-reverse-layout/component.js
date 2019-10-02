import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

// BEGIN-SNIPPET toggle-argument-reverse-layout.js
export default class ToggleArgumentReverseLayoutComponent extends Component {
  @tracked value = true;
}
// END-SNIPPET
