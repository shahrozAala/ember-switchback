import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render, click } from '@ember/test-helpers';
import { percySnapshot } from 'ember-percy';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | Select Time', function (hooks) {
  setupRenderingTest(hooks);

  test('Percy and a11y', async function (assert) {
    this.set('novalue', '');
    this.set('onchange', () => {});
    this.set('value', 5000);

    await render(hbs`
      <Switchback />
      <Frame {{style padding="all-1" margin="all-1"}}>
        <Heading {{style margin="bottom-15"}}>Open Select</Heading>

        <SelectTime
          @value={{this.value}}
          @onChange={{action this.onchange}}
          {{style margin="y-15"}}
          data-test-select />

        <Heading {{style margin="bottom-1"}}>Default</Heading>

        <SelectTime
          @value={{this.novalue}}
          @onChange={{action this.onchange}}
          {{style margin="bottom-1"}} />

        <Heading {{style margin="top-2 bottom-1"}}>Placeholder</Heading>

        <SelectTime
          @value={{this.novalue}}
          @onChange={{action this.onchange}}
          @placeholder="Please select a time"
          {{style margin="bottom-1"}} />

        <Heading {{style margin="top-2 bottom-1"}}>Value</Heading>

        <SelectTime
          @value={{this.value}}
          @onChange={{action this.onchange}}
          {{style margin="bottom-1"}} />

        <Heading {{style margin="top-2 bottom-1"}}>Disabled</Heading>

        <SelectTime
          @value={{this.value}}
          @disabled={{true}}
          @onChange={{action this.onchange}} />

        <Heading {{style margin="top-2 bottom-1"}}>Disabled Placeholder</Heading>

        <SelectTime
          @disabled={{true}}
          @onChange={{action this.onchange}}
          @placeholder="Please select a time" />
      </Frame>
    `);

    await click('[data-test-select] [role="button"]');

    assert.ok(true, 'Percy screenshot taken.');
    percySnapshot(assert);

    // Disable A11y audit as EmberPowerSelect is not accessible
    // await a11yAudit();
    // assert.ok(true, 'No a11y errors found.');
  });

  test('Min and max adjusts options', async function (assert) {
    this.set('onchange', () => {});
    this.set('value', 2.5 * 60 * 60); // 2:30am
    this.set('min', 2 * 60 * 60); // 2:00am
    this.set('max', 4 * 60 * 60); // 4:00am

    await render(hbs`
      <Switchback />
      <Frame {{style padding="all-1" margin="all-1"}}>
        <SelectTime
          @value={{this.value}}
          @min={{this.min}}
          @max={{this.max}}
          @onChange={{action this.onchange}}
          {{style margin="y-15"}}
          data-test-select />
      </Frame>
    `);

    await click('[data-test-select] [role="button"]');

    assert.dom('.ember-power-select-option').exists({ count: 9 }, 'Min and max works');
  });

  test('Increment works', async function (assert) {
    this.set('onchange', () => {});
    this.set('value', 9000); // 2:30am
    this.set('min', 7200); // 2:00am
    this.set('max', 14400); // 4:00am
    this.set('increment', 300); // 5 minutes

    await render(hbs`
      <Switchback />
      <Frame {{style padding="all-1" margin="all-1"}}>
        <SelectTime
          @value={{this.value}}
          @min={{this.min}}
          @max={{this.max}}
          @increment={{this.increment}}
          @onChange={{action this.onchange}}
          {{style margin="y-15"}}
          data-test-select />
      </Frame>
    `);

    await click('[data-test-select] [role="button"]');

    assert.dom('.ember-power-select-option').exists({ count: 25 }, 'Increment works');
  });

  test('Selection values are correct', async function (assert) {
    this.set('onchange', () => {});
    this.set('value', 9000); // 2:30am
    this.set('min', 7200); // 2:00am
    this.set('max', 14400); // 4:00am
    this.set('increment', 300); // 5 minutes

    await render(hbs`
      <Switchback />
      <Frame {{style padding="all-1" margin="all-1"}}>
        <SelectTime
          @value={{this.value}}
          @min={{this.min}}
          @max={{this.max}}
          @increment={{this.increment}}
          @onChange={{fn (mut this.value)}}
          {{style margin="y-15"}}
          data-test-select />
      </Frame>
    `);

    await click('[data-test-select] [role="button"]');
    await click('[data-option-index]:first-child');

    assert.equal(this.value, 2 * 60 * 60, 'First option in seconds is correct');

    await click('[data-test-select] [role="button"]');
    await click('[data-option-index]:last-child');

    assert.equal(this.value, 4 * 60 * 60, 'Last option in seconds is correct');
  });
});
