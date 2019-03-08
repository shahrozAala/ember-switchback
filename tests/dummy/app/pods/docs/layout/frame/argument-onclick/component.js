import { action } from '@ember-decorators/object';

import Component from '@ember/component';

// BEGIN-SNIPPET frame-argument-onclick.js
export default class FrameArgumentOnClickComponent extends Component {
  @action
  onclick() {
    window.alert('Frame clicked');
  }
}
// END-SNIPPET
