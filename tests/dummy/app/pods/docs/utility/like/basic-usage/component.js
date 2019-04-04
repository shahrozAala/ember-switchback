import { action } from '@ember-decorators/object';

import Component, { tracked } from 'sparkles-component';

// BEGIN-SNIPPET like-basic-usage.js
export default class LikeBasicUsageComponent extends Component {
  @tracked value = false;

  @action
  onLike(value) {
    this.value = value;
  }
}
// END-SNIPPET
