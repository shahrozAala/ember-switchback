import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

// BEGIN-SNIPPET modal-basic-usage.js
export default class ModalBasicUsageComponent extends Component {
  @tracked showModal = false;
}
// END-SNIPPET
