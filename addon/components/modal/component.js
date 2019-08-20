/** @documenter esdoc */

import Component, { tracked } from 'sparkles-component';
import { guidFor } from '@ember/object/internals';
import { action } from '@ember-decorators/object';
import { task } from 'ember-concurrency-decorators';
import { next } from '@ember/runloop';
import fade from 'ember-animated/transitions/fade';
import scaleAndFade from '@outdoorsyco/ember-switchback/transitions/scale-and-fade';
import { REM_MULTIPLIER } from '@outdoorsyco/ember-switchback/modifiers/bind-attribute-to-min-width';
import { assert, warn } from '@ember/debug';
import { getOwner } from '@ember/application';

const ESC = 27;

/**
 * A modal dialog.
 *
 * ```handlebars
 * <Modal
 *  @onClose={{action "continue"}}
 *  @padding="all-1.5" as |m|>
 *
 *  <Heading id={{m.labelledbyId}}>
 *    Sample modal
 *  </Heading>
 *  <P>
 *    Content of the modal
 *  </P>
 *  <Button onclick={{m.close}}>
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

  /**
   * Because we remove the margin around the modal when it is fullscreen we
   * need to set a higher threshold for the upper bound or it will cause continuous
   * reflows if the width falls between (lower bound) and (upper bound - margin).
   */
  get minWidthUpperBound() {
    const computedStyles = window.getComputedStyle(this.windowElement);
    const xMargin = parseInt(computedStyles.marginLeft) + parseInt(computedStyles.marginRight);
    return this.minWidth + Math.ceil(xMargin / REM_MULTIPLIER);
  }

  @tracked('args')
  get minWidth() {
    return parseInt(this.args.minWidth || 20);
  }

  @tracked('args')
  get closeOnEsc() {
    assert(
      'closeOnEsc must be a boolean value',
      this.args.closeOnEsc === undefined || typeof this.args.closeOnEsc === 'boolean',
    );
    return this.args.closeOnEsc !== undefined ? this.args.closeOnEsc : true;
  }

  didInsertElement() {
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

  @action
  onResize() {
    let vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
  }

  /**
   * Shows the modal and manages the focus state.
   */
  show() {
    this.renderModal = true;
    this.previousFocusElement = document.activeElement;

    // Prevents the page from scrolling behind the modal
    document.body.style.overflow = 'hidden';

    this.onResize();
    window.addEventListener('resize', this.onResize);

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

    window.removeEventListener('resize', this.onResize);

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

  destroy() {
    warn(
      'You must close <Modal> using the yielded `close` method. You most likely used an {{if}} statement to remove the modal.',
      this.hide.performCount > 0,
      {
        id: 1,
      },
    );

    // Only make page scrollable if no other modals are visible
    if (document.getElementById('switchback-modals').children.length === 1) {
      document.body.style.overflow = '';
    }
  }
}
