import Component from '@glimmer/component';
import { action } from '@ember/object';
import { inject as service } from '@ember/service';
import { DOWN_ARROW, UP_ARROW, HOME, END } from '@outdoorsyco/ember-switchback/utils/key-codes';
import {
  focusNextElement,
  focusPreviousElement,
  focusFirstElement,
  focusLastElement,
} from '@outdoorsyco/ember-switchback/utils/focus';

export default class MenuButtonOptions extends Component {
  @service switchback;

  get optionsElement() {
    return document.getElementById(this.args.menuId);
  }

  @action
  onKeyDown(event) {
    switch (event.which) {
      case DOWN_ARROW:
        event.preventDefault();
        focusNextElement({ scope: this.optionsElement });
        break;

      case UP_ARROW:
        event.preventDefault();
        focusPreviousElement({ scope: this.optionsElement });
        break;

      case HOME:
        event.preventDefault();
        focusFirstElement({ scope: this.optionsElement });
        break;

      case END:
        event.preventDefault();
        focusLastElement({ scope: this.optionsElement });
        break;
    }
  }
}
