import FormInput from '../form-input/component';
import { inject as service } from '@ember-decorators/service';

/**
 * An select wrapped around ember-power-select
 *
 * ```handlebars
 * <Select
 *  @value={{this.value}}
 *  @options={{this.options}}
 *  @searchField="name"
 *  @placeholder="Select a country" as |option|>
 *  {{option.name}}
 * </Select>
 * ```
 * @public
 */
export default class Select extends FormInput {
  @service switchback;

  get noMatchesMessage() {
    let intl = this.switchback.intl;
    let key = 'form.select.no-results';

    if (intl && intl.exists(key)) {
      return intl.t(key);
    } else {
      return 'No results found.';
    }
  }
}
