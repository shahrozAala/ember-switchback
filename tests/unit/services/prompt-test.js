import { module, test } from 'qunit';
import { render, click } from '@ember/test-helpers';
import { setupRenderingTest } from 'ember-qunit';
import hbs from 'htmlbars-inline-precompile';

module('Unit | Service | prompt', function(hooks) {
  setupRenderingTest(hooks);

  test('Prompts gets added to registry and renders', async function(assert) {
    let prompt = this.owner.lookup('service:prompt');

    await render(hbs`
      <Switchback />
    `);

    prompt.show('prompt-content');

    /**
     * Ensures modal are in the dom. We can't await the prompt.show because
     * it won't resolve until the user accepts or cancels it.
     */
    await new Promise(resolve => setTimeout(resolve, 10));

    assert.ok(prompt.registry.length === 1);
    assert.dom('[data-test-modal]').exists({ count: 1 });

    prompt.show('prompt-content');
    await new Promise(resolve => setTimeout(resolve, 10));

    assert.ok(prompt.registry.length === 2);
    assert.dom('[data-test-modal]').exists({ count: 2 });
  });

  test('Prompts accepting works', async function(assert) {
    assert.expect(1);

    let prompt = this.owner.lookup('service:prompt');
    let value;

    await render(hbs`
      <Switchback />
    `);

    prompt
      .show('prompt-content', undefined, {})
      .then(response => {
        value = response;
      })
      .catch(() => {
        assert.ok(false, 'Prompt is not suppose to return cancelled');
      });

    await new Promise(resolve => setTimeout(resolve, 10));
    await click('[data-test-accept]');
    await new Promise(resolve => setTimeout(resolve, 10));

    assert.ok(value === 'accepted');
  });

  test('Prompts accepting works', async function(assert) {
    assert.expect(1);

    let prompt = this.owner.lookup('service:prompt');

    await render(hbs`
      <Switchback />
    `);

    prompt
      .show('prompt-content', undefined, {})
      .then(() => {
        assert.ok(false, 'Prompt is not suppose to return accepted');
      })
      .catch(error => {
        assert.ok(error === 'cancelled', 'Prompt was cancelled');
      });

    await new Promise(resolve => setTimeout(resolve, 10));
    await click('[data-test-cancel]');
  });
});
