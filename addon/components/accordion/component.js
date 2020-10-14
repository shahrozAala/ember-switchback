import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { guidFor } from '@ember/object/internals';
import fade from 'ember-animated/transitions/fade';
import { inject as service } from '@ember/service';

/**
 * Accordion
 *
 * ```handlebars
 * <Accordion />
 * ```
 * @public
 */
export default class Accordion extends Component {
  @service switchback;

  titleId = `${guidFor(this)}--title`;
  toggleId = `${guidFor(this)}--toggle`;

  fadeTransition = fade;

  @tracked expanded = this.args.expanded || false;
}
