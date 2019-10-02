import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

// BEGIN-SNIPPET select-argument-loading.js
export default class SelectArgumentLoadingComponent extends Component {
  @tracked value;
}
// END-SNIPPET
