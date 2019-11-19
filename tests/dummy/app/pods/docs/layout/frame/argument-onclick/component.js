import Component from '@glimmer/component';
import { action } from '@ember/object';

// BEGIN-SNIPPET frame-argument-onclick.js
export default class FrameArgumentOnClickComponent extends Component {
  @action
  onClick() {
    window.alert('Frame clicked');
  }
}
// END-SNIPPET
