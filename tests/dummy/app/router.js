import AddonDocsRouter, { docsRoute } from 'ember-cli-addon-docs/router';
import config from './config/environment';

const Router = AddonDocsRouter.extend({
  location: config.locationType,
  rootURL: config.rootURL,
});

Router.map(function() {
  docsRoute(this, function() {
    this.route('design', function() {
      this.route('colors');
      this.route('shadows');
    });

    this.route('typography', function() {
      this.route('heading');
      this.route('p');
    });

    this.route('buttons', function() {
      this.route('button');
    });

    this.route('layout', function() {
      this.route('grid');
      this.route('spacing');
      this.route('frame');
      this.route('hr');
    });
  });

  this.route('not-found', { path: '/*path' });
});

export default Router;
