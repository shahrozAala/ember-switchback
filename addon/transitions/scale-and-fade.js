// Copied from https://github.com/ember-animation/ember-animated/issues/38
import { Promise } from 'ember-animated';
import scale from '@outdoorsyco/ember-switchback/motions/scale';
import opacity from 'ember-animated/motions/opacity';
import { parallel } from 'ember-animated';

/**
 * Transition used by modal when showing and hiding.
 */
export default function*({ removedSprites, insertedSprites, keptSprites, duration }) {
  yield Promise.all(
    removedSprites.map(s => {
      if (s.revealed) {
        parallel(opacity(s, { to: 0, duration }), scale(s, { from: 1, to: 0.9, duration }));
      }
    }),
  );

  insertedSprites
    .concat(keptSprites)
    .map(s => parallel(opacity(s, { to: 1, duration }), scale(s, { from: 0.9, to: 1, duration })));
}
