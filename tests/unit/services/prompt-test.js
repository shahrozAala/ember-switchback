import { module, test } from 'qunit';
import { render, click, settled } from '@ember/test-helpers';
import { setupRenderingTest } from 'ember-qunit';
import hbs from 'htmlbars-inline-precompile';
import { percySnapshot } from 'ember-percy';
import a11yAudit from 'ember-a11y-testing/test-support/audit';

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
    await settled();

    assert.ok(prompt.registry.length === 1);
    assert.dom('[data-test-modal]').exists({ count: 1 });

    prompt.show('prompt-content');
    await settled();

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
        assert.ok(false, 'Prompt is not supposed to return cancelled');
      });

    await settled();
    await click('[data-test-accept]');

    assert.ok(value === 'accepted');
  });

  test('Prompts cancelling works', async function(assert) {
    assert.expect(1);

    let prompt = this.owner.lookup('service:prompt');

    await render(hbs`
      <Switchback />
    `);

    prompt
      .show('prompt-content', undefined, {})
      .then(() => {
        assert.ok(false, 'Prompt is not supposed to return accepted');
      })
      .catch(error => {
        assert.ok(error === 'cancelled', 'Prompt was cancelled');
      });

    await settled();
    await click('[data-test-cancel]');
  });

  test('Question prompt a11y and percy', async function(assert) {
    assert.expect(3);

    let prompt = this.owner.lookup('service:prompt');

    await render(hbs`
      <Switchback />
    `);

    prompt
      .question(
        {
          title: 'Are you sure you want to cancel your vehicle booking?',
          description: 'You won’t be able to undo this.',
          accept: {
            label: 'Cancel Booking',
            variant: 'dangerous',
          },
          cancel: {
            label: 'Keep Booking',
          },
        },
        {
          minWidth: 26,
          maxWidth: 30,
        },
      )
      .then(() => {
        assert.ok(true, 'Prompt is not supposed to return accepted');
      })
      .catch(error => {
        assert.ok(error === 'cancelled', 'Prompt was cancelled');
      });

    await settled();
    assert.ok(true, 'Percy screenshot taken.');
    percySnapshot(assert);

    await a11yAudit();
    assert.ok(true, 'No a11y errors found.');

    await click('[data-test-cancel]');
  });

  test('Inform prompt a11y and percy', async function(assert) {
    assert.expect(3);

    let prompt = this.owner.lookup('service:prompt');

    await render(hbs`
      <Switchback />
    `);

    prompt
      .inform(
        {
          title: 'Please remind Tom Dale to check his email to finish the driver setup.',
          description: 'A description is optional.',
          close: {
            label: 'Close',
          },
        },
        {
          minWidth: 26,
          maxWidth: 30,
        },
      )
      .then(() => {
        assert.ok(true, 'Prompt has been closed');
      });

    await settled();
    assert.ok(true, 'Percy screenshot taken.');
    percySnapshot(assert);

    await a11yAudit();
    assert.ok(true, 'No a11y errors found.');

    await click('[data-test-accept]');
  });
});
