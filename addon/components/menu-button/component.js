import Component from '@glimmer/component';
import { guidFor } from '@ember/object/internals';

/**
 * Shows a list of options relative to an element.
 *
 * ```handlebars
 * TODO
 * ```
 * @public
 */
export default class MenuButton extends Component {
  menuId = `${guidFor(this)}--menu`;
}
