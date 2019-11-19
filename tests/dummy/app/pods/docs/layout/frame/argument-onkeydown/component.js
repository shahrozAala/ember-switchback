import Component from '@glimmer/component';
import { action } from '@ember/object';

// BEGIN-SNIPPET frame-argument-onkeydown.js
export default class FrameArgumentOnKeyDownComponent extends Component {
  @action
  onKeyDown() {
    window.alert('Keypress detected');
  }
}
// END-SNIPPET
