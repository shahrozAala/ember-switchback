import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render, click } from '@ember/test-helpers';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Element Modifier | on-click-outside', function (hooks) {
  setupRenderingTest(hooks);

  test('It works', async function (assert) {
    assert.expect(1);

    let onClick = () => {
      assert.ok(true, 'Action triggered');
    };

    this.set('onClick', onClick);

    await render(hbs`
      <div
        {{style padding="all-5"}}
        data-test-outer>
        <div
          {{on-click-outside (action this.onClick)}}
          data-test-inner>
        </div>
      </div>
    `);

    await click('[data-test-inner');
    await click('[data-test-outer');
  });
});
