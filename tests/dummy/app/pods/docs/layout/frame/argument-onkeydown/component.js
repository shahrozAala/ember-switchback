import { action } from '@ember-decorators/object';

import Component from '@ember/component';

// BEGIN-SNIPPET frame-argument-onkeydown.js
export default class FrameArgumentOnKeyDownComponent extends Component {
  @action
  onKeyDown() {
    window.alert('Keypress detected');
  }
}
// END-SNIPPET
