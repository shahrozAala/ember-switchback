/** @documenter esdoc */

import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { guidFor } from '@ember/object/internals';
import { action } from '@ember/object';
import { task } from 'ember-concurrency-decorators';
import { next } from '@ember/runloop';
import fade from 'ember-animated/transitions/fade';
import scaleAndFade from '@outdoorsyco/ember-switchback/transitions/scale-and-fade';
import { assert, warn } from '@ember/debug';
import { getOwner } from '@ember/application';
import { ESC } from '@outdoorsyco/ember-switchback/utils/key-codes';

/**
 * A modal dialog.
 *
 * ```handlebars
 * <Modal
 *  @onClose={{action "continue"}}
 *  {{style padding="all-1.5"}} as |m|>
 *
 *  <Heading id={{m.labelledbyId}}>
 *    Sample modal
 *  </Heading>
 *  <P>
 *    Content of the modal
 *  </P>
 *  <Button {{on "click" m.close}}>
 *    Close Modal
 *  </Button>
 *
 * </Modal>
 * ```
 * @public
 */
export default class Modal extends Component {
  @tracked renderModal;

  fadeTransition = fade;
  scaleAndFadeTransition = scaleAndFade;

  /**
   * Stores a reference to the element that had focus before the
   * modal was shown.
   */
  previousFocusElement;

  windowId = `${guidFor(this)}--window`;
  labelledbyId = `${guidFor(this)}--labelledby`;

  get windowElement() {
    return document.getElementById(this.windowId);
  }

  get animationDuration() {
    const { environment } = getOwner(this).resolveRegistration('config:environment');
    return environment === 'test' ? 0 : 200;
  }

  get minWidth() {
    return parseInt(this.args.minWidth || 20);
  }

  get closeOnEsc() {
    assert(
      'closeOnEsc must be a boolean value',
      this.args.closeOnEsc === undefined || typeof this.args.closeOnEsc === 'boolean',
    );
    return this.args.closeOnEsc !== undefined ? this.args.closeOnEsc : true;
  }

  @action
  onDidInsert() {
    this.show();
  }

  @action
  onEsc() {
    if (this.closeOnEsc) {
      this.hide.perform({ cancelled: true });
    }
  }

  @action
  onKeyDown(event) {
    if (event.which === ESC) {
      this.onEsc();
    }
  }

  /**
   * Shows the modal and manages the focus state.
   */
  show() {
    this.renderModal = true;
    this.previousFocusElement = document.activeElement;

    // Prevents the page from scrolling behind the modal
    document.body.style.overflow = 'hidden';

    next(this, () => {
      if (this.windowElement) {
        this.windowElement.focus();
      }
    });
  }

  /**
   * Hides the modal and ensures that focus is restored
   * to where it was before the modal was shown.
   */
  @task
  hide = function*(options = { cancelled: false }) {
    this.renderModal = false;

    if (this.previousFocusElement) {
      this.previousFocusElement.focus();
    }

    /**
     * We delay until after the animation had time to finish before the
     * onClose is called and the Modal is removed from the dom.
     */
    yield new Promise(resolve => setTimeout(resolve, this.animationDuration));
    this.args.onClose(options);
  };

  willDestroy() {
    super.willDestroy(...arguments);

    warn(
      'You must close <Modal> using the yielded `close` method. You most likely used an {{if}} statement to remove the modal.',
      this.hide.performCount > 0,
      {
        id: 1,
      },
    );

    // Only make page scrollable if no other modals are visible
    if (document.querySelectorAll('#switchback-modals [data-modal]').length === 1) {
      document.body.style.overflow = '';
    }
  }
}
