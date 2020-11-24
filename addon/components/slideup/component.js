import Component from '@glimmer/component';
import opacity from 'ember-animated/motions/opacity';
import move from 'ember-animated/motions/move';

/**
 * Positions and shows a popup window at the bottom of the
 * screen. The popup can be dismissed by swiping it down.
 *
 * ```handlebars
 * <Slideup
 *   @show={{this.show}}
 *   @onDismiss={{fn (mut this.show) false}}>
 *    Content
 * </Slideup>
 * ```
 * @public
 */
export default class Slideup extends Component {
  // eslint-disable-next-line require-yield
  slideupTransition = function* ({ removedSprites, insertedSprites, duration }) {
    insertedSprites.forEach(sprite => {
      sprite.applyStyles({ transition: 'none' });
      sprite.startAtPixel({ y: window.innerHeight });
      move(sprite, { duration });
    });

    removedSprites.forEach(sprite => {
      sprite.applyStyles({ transition: 'none' });
      sprite.endAtPixel({ y: window.innerHeight });
      move(sprite, { duration });
    });
  };

  // eslint-disable-next-line require-yield
  overlayTransition = function* ({ removedSprites, insertedSprites, duration }) {
    insertedSprites.forEach(sprite => {
      sprite.applyStyles({ opacity: '0' });
      opacity(sprite, { to: 1, duration });
    });

    removedSprites.forEach(sprite => {
      opacity(sprite, { to: 0, duration });
    });
  };
}
