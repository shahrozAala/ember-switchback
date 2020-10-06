/** @documenter esdoc */

import Component from '@glimmer/component';
import { action } from '@ember/object';
import { getOwner } from '@ember/application';

/**
 * A component that implements the dom part of the framework.
 *
 * ```handlebars
 *  <Switchback />
 * ```
 * @public
 */
export default class Switchback extends Component {
  /**
   * Allows switchback to know if the consuming app is
   * using ember-fastboot
   */
  get isFastBoot() {
    let fastboot = getOwner(this).lookup('service:fastboot');

    return fastboot && fastboot.isFastBoot;
  }

  onDidInsert() {
    this.onResize();
    window.addEventListener('resize', this.onResize);
    window.addEventListener('orientationchange', this.onResize);
  }

  @action
  onResize() {
    let vh = window.innerHeight * 0.01;
    let vw = window.innerWidth * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
    document.documentElement.style.setProperty('--vw', `${vw}px`);
  }

  /**
   * Remove event listeners. Under normal circumstances this wouldn't be
   * necessary since this component should ever only get rendered once
   * and never un-rendered. However, in tests it can get added and torn
   * down repeatedly so we need to do cleanup so it doesn't leak memory.
   */
  willDestroy() {
    if (this.isFastBoot) {
      return;
    }

    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('orientationchange', this.onResize);
  }
}
