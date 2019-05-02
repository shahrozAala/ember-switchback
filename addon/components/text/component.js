import Component, { tracked } from 'sparkles-component';

/**
 * Displays a piece of inline text.
 *
 * ```handlebars
 * <Text>Inline text</Text>
 * ```
 * @public
 */
export default class Text extends Component {
  @tracked textStyle = 'default';
}
