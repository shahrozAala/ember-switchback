import AddonDocsRouter, { docsRoute } from 'ember-cli-addon-docs/router';
import config from './config/environment';

const Router = AddonDocsRouter.extend({
  location: config.locationType,
  rootURL: config.rootURL,
});

Router.map(function () {
  docsRoute(this, function () {
    this.route('breakpoints');

    this.route('styles', function () {
      this.route('background');
      this.route('margin');
      this.route('padding');
      this.route('shadow');
      this.route('text');
      this.route('border');
      this.route('radius');
      this.route('display');
    });

    this.route('scales', function () {
      this.route('colors');
      this.route('shadows');
      this.route('typography');
      this.route('grid');
      this.route('text-styles');
    });

    this.route('typography', function () {
      this.route('heading');
      this.route('paragraph');
      this.route('text');
      this.route('list');
    });

    this.route('buttons', function () {
      this.route('button');
      this.route('menu-button');
    });

    this.route('forms', function () {
      this.route('form');
      this.route('fieldset');
      this.route('input');
      this.route('textarea');
      this.route('checkbox');
      this.route('toggle');
      this.route('radioset');
      this.route('select');
      this.route('select-time');
      this.route('counter');
      this.route('range');
      this.route('rater');
    });

    this.route('modals', function () {
      this.route('modal');
      this.route('prompts');
      this.route('popup');
      this.route('slideup');
      this.route('dropdown');
      this.route('help');
      this.route('layout-default');
      this.route('layout-inform');
      this.route('layout-question');
    });

    this.route('layout', function () {
      this.route('accordion');
      this.route('frame');
      this.route('hr');
    });

    this.route('utility', function () {
      this.route('badge');
      this.route('close');
      this.route('like');
      this.route('loading');
      this.route('rating');
    });
  });

  this.route('not-found', { path: '/*path' });
});

export default Router;
