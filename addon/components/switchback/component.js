/** @documenter esdoc */

import Component from 'sparkles-component';
import { action } from '@ember-decorators/object';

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
}
