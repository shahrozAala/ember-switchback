import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';
import { inject as service } from '@ember/service';

/**
 * Shows a popup when the user clicks on an element.
 *
 * ```handlebars
 * TODO
 * ```
 * @public
 */
export default class Dropdown extends Component {
  @service switchback;

  /**
   * If the window should be shown or not.
   */
  @tracked isOpen = false;

  /**
   * The element that the option list should attach to if in
   * a desktop environment.
   */
  @tracked targetElement;

  /**
   * Stores a reference to the element that had focus before the
   * dropdown was opened.
   */
  previousFocusElement;

  /**
   * Shows the popup
   *
   * @param {Event} event - The click event
   */
  @action
  open(event) {
    this.previousFocusElement = document.activeElement;
    this.targetElement = event.target;
    this.isOpen = true;
  }

  /**
   * Hides the popup
   *
   * @param {Event} [event] - The click event
   */
  @action
  close(event) {
    /**
     * If the user clicked on the trigger this prevents it from showing
     * the popup immediately after we close it.
     */
    if (event && this.targetElement.contains(event.target)) {
      event.cancelBubble = true;
    }

    this.isOpen = false;

    if (this.previousFocusElement) {
      this.previousFocusElement.focus();
    }
  }
}
