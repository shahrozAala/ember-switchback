import Application from '@ember/application';

import { initialize } from 'dummy/initializers/add-modal-container';
import { module, test } from 'qunit';
import { setupTest } from 'ember-qunit';
import { run } from '@ember/runloop';

module('Unit | Initializer | add-modal-container', function(hooks) {
  setupTest(hooks);

  hooks.beforeEach(function() {
    // eslint-disable-next-line ember/no-classic-classes
    this.TestApplication = Application.extend();
    this.TestApplication.initializer({
      name: 'initializer under test',
      initialize,
    });

    this.application = this.TestApplication.create({ autoboot: false });
  });

  hooks.afterEach(function() {
    run(this.application, 'destroy');
  });

  // Replace this with your real tests.
  test('it works', async function(assert) {
    await this.application.boot();

    assert.dom('#switchback-modals').exists();
    assert.ok(true);
  });
});
