import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render, click, getRootElement } from '@ember/test-helpers';
import { percySnapshot } from 'ember-percy';
import a11yAudit from 'ember-a11y-testing/test-support/audit';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | like', function (hooks) {
  setupRenderingTest(hooks);

  test('Percy and a11y', async function (assert) {
    getRootElement().setAttribute('tabIndex', '0');
    await render(hbs`
      <BackgroundHelper data-test-like-container >
        <Like @value={{true}} />
        <Like @value={{false}} @count="20" />
      </BackgroundHelper>
    `);

    assert.ok(true, 'Percy screenshot taken.');
    percySnapshot(assert);

    await a11yAudit('[data-test-like-container]');
    assert.ok(true, 'No a11y errors found.');
  });

  test('onLike works', async function (assert) {
    assert.expect(1);

    this.set('onLike', function (options) {
      assert.ok(options === true, 'onLike function called with proper value.');
    });

    await render(hbs`
      <Like @onLike={{action onLike}} @value={{false}} data-test-liked />
    `);

    await click('[data-test-liked] button');
  });
});
