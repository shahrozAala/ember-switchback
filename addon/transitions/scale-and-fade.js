// Copied from https://github.com/ember-animation/ember-animated/issues/38
import scale from '@outdoorsyco/ember-switchback/motions/scale';
import opacity from 'ember-animated/motions/opacity';
import { parallel } from 'ember-animated';

/**
 * Transition used by modal when showing and hiding.
 */
// eslint-disable-next-line require-yield
export default function* ({ removedSprites, insertedSprites, keptSprites, duration }) {
  removedSprites.forEach(sprite => {
    if (sprite.revealed) {
      parallel(opacity(sprite, { to: 0, duration }), scale(sprite, { from: 1, to: 0.9, duration }));
    }
  });

  insertedSprites.concat(keptSprites).forEach(sprite => {
    parallel(opacity(sprite, { to: 1, duration }), scale(sprite, { from: 0.9, to: 1, duration }));
  });
}
