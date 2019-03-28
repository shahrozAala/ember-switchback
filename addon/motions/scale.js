// Copied from https://github.com/ember-animation/ember-animated/issues/38
import { Motion, rAF, Tween } from 'ember-animated';
import { easeInAndOut } from 'ember-animated/easings/cosine';

export default function scale(sprite, opts) {
  return new Scale(sprite, opts).run();
}

export class Scale extends Motion {
  constructor(sprite, opts) {
    super(sprite, opts);
    this.prior = null;
    this.tween = null;
  }

  interrupted(motions) {
    this.prior = motions.find(m => m instanceof this.constructor);
  }

  *animate() {
    let { sprite, duration, opts } = this;
    let to =
      opts.to != null
        ? opts.to
        : sprite.finalComputedStyle != null
        ? parseFloat(sprite.finalComputedStyle.opacity)
        : 1;
    let from;

    if (this.prior) {
      from = this.prior.tween.currentValue;
      duration = Math.abs(from - to) * duration; // set proportional duration
    } else {
      from =
        opts.from != null
          ? opts.from
          : sprite.initialComputedStyle != null
          ? parseFloat(sprite.initialComputedStyle.opacity)
          : 0;
    }

    this.tween = new Tween(from, to, duration, easeInAndOut);

    while (!this.tween.done) {
      sprite.applyStyles({
        transform: `scale(${this.tween.currentValue})`,
      });
      yield rAF();
    }
  }
}
