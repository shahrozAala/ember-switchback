import Text from '../text/component';
import { tracked } from 'sparkles-component';

/**
 * TODO
 *
 * ```handlebars
 * TODO
 * ```
 * @public
 */
export default class Label extends Text {
  @tracked tagName = 'label';
  @tracked textStyle = 'label';
  @tracked margin = 'bottom-0.5';
}
