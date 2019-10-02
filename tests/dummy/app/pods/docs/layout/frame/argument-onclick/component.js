import { action } from '@ember/object';

import Component from '@ember/component';

// BEGIN-SNIPPET frame-argument-onclick.js
export default class FrameArgumentOnClickComponent extends Component {
  @action
  onClick() {
    window.alert('Frame clicked');
  }
}
// END-SNIPPET
