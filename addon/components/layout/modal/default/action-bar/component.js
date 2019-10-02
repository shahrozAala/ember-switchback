/** @documenter esdoc */

import Component from '@glimmer/component';

/**
 * Shows a bar for placing the actions of the modal.
 *
 * ```handlebars
 * <ActionBar>
 *  <Button {{on "click" this.save}}>
 *    Save Changes
 *  </Button>
 * </ActionBar>
 * ```
 * @public
 */
export default class ModalActionBar extends Component {}
