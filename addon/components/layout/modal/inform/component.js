/** @documenter esdoc */

import Component from 'sparkles-component';
import { assert } from '@ember/debug';

/**
 * Provides a layout to create a prompt that asks a polar question. This
 * is meant to be used via the prompt service.
 *
 * @public
 */
export default class LayoutModalQuestion extends Component {
  didInsertElement() {
    assert('You must pass in the modal object to <Layout::Modal::Default>', this.args.modal);
  }
}
