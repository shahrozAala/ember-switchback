import Component from '@glimmer/component';
import { action } from '@ember/object';
import { SPACE, ENTER } from '@outdoorsyco/ember-switchback/utils/key-codes';

export default class MenuButtonOption extends Component {
  /**
   * Focuses on the option when the user mouse in so we can
   * exclusively use the focus selector to style the option and
   * not risk having two options showing as selected when
   * the user combines mouse and keyboard navigation.
   */
  @action
  focus(event) {
    event.target.focus();
  }

  @action
  blur(event) {
    event.target.blur();
  }

  @action
  onKeyDown(event) {
    if (event.which === SPACE || event.which === ENTER) {
      event.preventDefault();
      event.target.click();
    }
  }
}
