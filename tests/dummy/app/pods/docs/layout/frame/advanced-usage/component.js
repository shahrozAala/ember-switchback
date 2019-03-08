import { action } from '@ember-decorators/object';

import Component from '@ember/component';

// BEGIN-SNIPPET frame-argument-onclick.js
export default class FrameArgumentOnClickComponent extends Component {
  selected = false;

  @action
  onClick() {
    window.alert('Banner clicked');
  }
}
// END-SNIPPET
