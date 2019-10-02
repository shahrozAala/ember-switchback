/** @documenter esdoc */

import Component from '@glimmer/component';
import { assert } from '@ember/debug';

/**
 * Provides contextual components from which to build a modal.
 *
 * ```handlebars
 * <Layout::Modal::Default as |l|>
 *  <l.Heading>
 *    Modal Title
 *  </l.Heading>
 *  <l.ActionBar>
 *    <Button {{on "click" this.save}}>
 *      Save Changes
 *    </Button>
 *  </l.ActionBar>
 *  <l.Close />
 * </Layout>
 * ```
 * @public
 */
export default class LayoutModalDefault extends Component {
  constructor(owner, args) {
    super(owner, args);
    assert('You must pass in the modal object to <Layout::Modal::Default>', args.modal);
  }
}
