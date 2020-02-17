import Component from '@glimmer/component';
import { action } from '@ember/object';
import { tryInvoke } from '@ember/utils';
import { ESC } from '@outdoorsyco/ember-switchback/utils/key-codes';
import scale from '@outdoorsyco/ember-switchback/motions/scale';
import opacity from 'ember-animated/motions/opacity';
import { easeOut, easeIn } from 'ember-animated/easings/cosine';

/**
 * Positions and shows a popup window relative to an element.
 *
 * ```handlebars
 * <Popup
 *   @show={{this.show}}
 *   @relativeTo="#target"
 *   @align="center"
 *   @onDismiss={{fn (mut this.show) false}}>
 *   Content
 * </Popup>
 * ```
 * @public
 */
export default class Popup extends Component {
  // eslint-disable-next-line require-yield
  transition = function*({ removedSprites, insertedSprites, keptSprites, duration }) {
    removedSprites.forEach(sprite => {
      if (sprite.revealed) {
        opacity(sprite, { to: 0, duration, easing: easeIn });
        scale(sprite, { from: 1, to: 0.6, duration, easing: easeIn });
      }
    });

    insertedSprites.concat(keptSprites).forEach(sprite => {
      opacity(sprite, { to: 1, duration, easing: easeOut });
      scale(sprite, { from: 0.6, to: 1, duration, easing: easeOut });
    });
  };

  @action
  dismiss(event) {
    tryInvoke(this.args, 'onDismiss', [event]);
  }

  @action
  onKeyDown(event) {
    if (event.which === ESC) {
      this.dismiss();
    }
  }
}
