import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { guidFor } from '@ember/object/internals';
import { action } from '@ember/object';
import { SPACE, ENTER } from '@outdoorsyco/ember-switchback/utils/key-codes';

/**
 * Show a help popup when a trigger is clicked or focused.
 *
 * ```handlebars
 * <Help>
 *  This is the help text.
 * </Help>
 * ```
 * @public
 */
export default class Help extends Component {
  triggerId = `${guidFor(this)}--trigger`;
  popupId = `${guidFor(this)}--popup`;

  @tracked show = false;

  @action
  onKeyDown(event) {
    if (event.keyCode === SPACE || event.keyCode === ENTER) {
      event.preventDefault();
      document.querySelector(`#${this.triggerId}`).click();
    }
  }
}
