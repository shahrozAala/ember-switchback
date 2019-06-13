import { module, test } from 'qunit';
import { percySnapshot } from 'ember-percy';
import { render } from '@ember/test-helpers';
import hbs from 'htmlbars-inline-precompile';
import { setupRenderingTest } from 'ember-qunit';
import a11yAudit from 'ember-a11y-testing/test-support/audit';

module('Integration | Component | TextInput/ValueBindingTest', function(hooks) {
  setupRenderingTest(hooks);

  test('Percy and a11y', async function(assert) {
    assert.expect(6);

    this.set('value', 'some value');

    await render(hbs`
      <TextInput
        @value={{this.value}}
        aria-label="medium" />
      <TextareaInput
        @value={{this.value}}
        aria-label="medium" />
    `);

    assert.dom('input').hasValue('some value');
    assert.dom('textarea').hasValue('some value');

    this.set('value', 'some new value');

    assert.dom('input').hasValue('some new value');
    assert.dom('textarea').hasValue('some new value');

    await percySnapshot(assert);
    assert.ok(true, 'Percy screenshot taken.');

    await a11yAudit();
    assert.ok(true, 'No a11y errors found.');
  });
});
