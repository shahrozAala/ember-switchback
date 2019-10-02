import Text from '../text/component';
import { tracked } from '@glimmer/tracking';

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
}
