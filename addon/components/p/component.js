import Text from '../text/component';
import { tracked } from 'sparkles-component';

/**
 * A typographic paragraph
 *
 * ```handlebars
 * <P>
 *   Paragraph text.
 * </P>
 * ```
 *
 * @public
 */
export default class P extends Text {
  @tracked tagName = 'p';
  @tracked textStyle = 'default';
}
