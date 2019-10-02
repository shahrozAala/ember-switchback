import { action } from '@ember/object';
import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';

// BEGIN-SNIPPET like-basic-usage.js
export default class LikeBasicUsageComponent extends Component {
  @tracked value = false;

  @action
  onLike(value) {
    this.value = value;
  }
}
// END-SNIPPET
