import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render, click, focus } from '@ember/test-helpers';
import { percySnapshot } from 'ember-percy';
import a11yAudit from 'ember-a11y-testing/test-support/audit';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | Help', function (hooks) {
  setupRenderingTest(hooks);

  test('Percy and a11y', async function (assert) {
    await render(hbs`
      <Switchback />

      <Frame data-test-help-container {{style padding="all-3" margin="all-1"}}>
        <Help @size="small">
          This is test content
        </Help>

        <Help>
          This is test content
        </Help>

        <br><br><br>
        <br><br><br>
        <br><br><br>

        <Help @placement="right" data-help-click>
          <div {{style padding="all-1"}}>
            This is test content
          </div>
        </Help>

        <br><br><br>

        <Help data-help-focus>
          This is test content
        </Help>
      </Frame>
    `);

    await click('[data-help-click]');
    await focus('[data-help-focus]');

    assert.ok(true, 'Percy screenshot taken.');
    percySnapshot(assert);

    await a11yAudit('[data-test-help-container]');
    assert.ok(true, 'No a11y errors found.');
  });
});
