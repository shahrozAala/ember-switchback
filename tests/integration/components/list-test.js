import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render, getRootElement } from '@ember/test-helpers';
import { percySnapshot } from 'ember-percy';
import a11yAudit from 'ember-a11y-testing/test-support/audit';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | list', function (hooks) {
  setupRenderingTest(hooks);

  test('Percy and a11y', async function (assert) {
    getRootElement().setAttribute('tabIndex', '0');
    await render(hbs`
      <div data-test-list-container>
        <List {{style margin="all-1"}} as |l|>
          <l.Item>Item</l.Item>
          <l.Item>Item</l.Item>
          <l.Item>Item</l.Item>
        </List>

        <List {{style margin="all-1"}} @variant="inline" as |l|>
          <l.Item>Item</l.Item>
          <l.Item>Item</l.Item>
          <l.Item>Item</l.Item>
        </List>

        <List {{style margin="all-1"}} @variant="checks" as |l|>
          <l.Item>Item</l.Item>
          <l.Item>Item</l.Item>
          <l.Item>Item</l.Item>
        </List>
      </div>
    `);

    assert.ok(true, 'Percy screenshot taken.');
    percySnapshot(assert);

    await a11yAudit('[data-test-list-container]');
    assert.ok(true, 'No a11y errors found.');
  });
});
