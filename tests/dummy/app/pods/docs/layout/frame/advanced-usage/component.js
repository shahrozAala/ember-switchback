import Component from '@glimmer/component';
import { action } from '@ember/object';

// BEGIN-SNIPPET frame-argument-onclick.js
export default class FrameArgumentOnClickComponent extends Component {
  selected = false;

  @action
  onClick() {
    window.alert('Banner clicked');
  }
}
// END-SNIPPET
