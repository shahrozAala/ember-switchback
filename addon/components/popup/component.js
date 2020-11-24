import Component from '@glimmer/component';
import flip from '@popperjs/core/lib/modifiers/flip';
import offset from '@popperjs/core/lib/modifiers/offset';
import arrow from '@popperjs/core/lib/modifiers/arrow';
import preventOverflow from '@popperjs/core/lib/modifiers/preventOverflow';
import { action } from '@ember/object';
import { tryInvoke } from '@ember/utils';
import { ESC } from '@outdoorsyco/ember-switchback/utils/key-codes';
import { assert } from '@ember/debug';
import { guidFor } from '@ember/object/internals';
import { task } from 'ember-concurrency-decorators';
import { timeout } from 'ember-concurrency';

/**
 * Positions and shows a popup window relative to an element.
 *
 * ```handlebars
 * <Popup
 *   @show={{this.show}}
 *   @relativeTo="#target"
 *   @placement="bottom"
 *   @onDismiss={{fn (mut this.show) false}}>
 *   Content
 * </Popup>
 * ```
 * @public
 */
export default class Popup extends Component {
  arrowId = `${guidFor(this)}--arrow`;

  get modifiers() {
    let offsetWithOptions = Object.assign({}, offset, {
      options: {
        offset: [0, this.spacing],
      },
    });

    let modifiers = [flip, preventOverflow, offsetWithOptions];

    if (this.args.enableArrow) {
      let arrowWithOptions = Object.assign({}, arrow, {
        options: {
          element: `#${this.arrowId}`,
          padding: 12,
        },
      });

      modifiers.push(arrowWithOptions);
    }

    return modifiers;
  }

  get spacing() {
    assert(
      '<Popup /> requires @spacing to be a number',
      !this.args.spacing || typeof this.args.spacing === 'number',
    );
    return this.args.spacing || this.args.enableArrow ? 16 : 8;
  }

  get popupElement() {
    return document.getElementById('switchback-popups');
  }

  @task
  dismissTask = function* (event) {
    yield timeout(200);
    tryInvoke(this.args, 'onDismiss', [event]);
  };

  @action
  dismiss(event) {
    this.dismissTask.perform(event);
  }

  @action
  onKeyDown(event) {
    if (event.which === ESC) {
      this.dismissTask.perform();
    }
  }
}
