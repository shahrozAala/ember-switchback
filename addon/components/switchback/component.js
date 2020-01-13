/** @documenter esdoc */

import Component from '@glimmer/component';
import { action } from '@ember/object';

/**
 * A component that implements the dom part of the framework.
 *
 * ```handlebars
 *  <Switchback />
 * ```
 * @public
 */
export default class Switchback extends Component {
  onDidInsert() {
    this.onResize();
    window.addEventListener('resize', this.onResize);
    window.addEventListener('orientationchange', this.onResize);
  }

  @action
  onResize() {
    let vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
  }

  /**
   * Remove event listeners. Under normal circumstances this wouldn't be
   * necessary since this component should ever only get rendered once
   * and never un-rendered. However, in tests it can get added and torn
   * down repeatedly so we need to do cleanup so it doesn't leak memory.
   */
  willDestroy() {
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('orientationchange', this.onResize);
  }
}
