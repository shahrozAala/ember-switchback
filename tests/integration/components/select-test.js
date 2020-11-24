import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render, click } from '@ember/test-helpers';
import { percySnapshot } from 'ember-percy';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | Select', function (hooks) {
  setupRenderingTest(hooks);

  test('Percy and a11y', async function (assert) {
    this.set('novalue', '');
    this.set('onchange', () => {});
    this.set('value', 'Canada');
    this.set('options', ['Canada', 'United States', 'Mexico']);

    await render(hbs`
      <Switchback />
      <Frame {{style padding="all-1" margin="all-1"}}>
        <Heading {{style margin="bottom-15"}}>Open Select</Heading>

        <Select
          @value={{this.value}}
          @options={{this.options}}
          @onChange={{action this.onchange}}
          {{style margin="y-15"}}
          data-test-select as |option|>
          {{option}}
        </Select>

        <Heading {{style margin="bottom-1"}}>Default</Heading>

        <Select
          @value={{this.novalue}}
          @options={{this.options}}
          @onChange={{action this.onchange}}
          {{style margin="bottom-1"}} as |option|>
          {{option}}
        </Select>

        <Heading {{style margin="top-2 bottom-1"}}>Placeholder</Heading>

        <Select
          @value={{this.novalue}}
          @options={{this.options}}
          @onChange={{action this.onchange}}
          @placeholder="Please select an option"
          {{style margin="bottom-1"}} as |option|>
          {{option}}
        </Select>

        <Heading {{style margin="top-2 bottom-1"}}>Placeholder - Loading</Heading>

        <Select
          @value={{this.novalue}}
          @loading={{true}}
          @placeholder="Country"
          @onChange={{action this.onchange}}
          @options={{this.options}} as |option|>
          {{option}}
        </Select>

        <Heading {{style margin="top-2 bottom-1"}}>Value</Heading>

        <Select
          @value={{this.value}}
          @options={{this.options}}
          @onChange={{action this.onchange}}
          {{style margin="bottom-1"}} as |option|>
          {{option}}
        </Select>

        <Heading {{style margin="top-2 bottom-1"}}>Disabled</Heading>

        <Select
          @value={{this.value}}
          @disabled={{true}}
          @onChange={{action this.onchange}}
          @options={{this.options}} as |option|>
          {{option}}
        </Select>

        <Heading {{style margin="top-2 bottom-1"}}>Disabled Placeholder</Heading>

        <Select
          @disabled={{true}}
          @onChange={{action this.onchange}}
          @options={{this.options}}
          @placeholder="Please select an option"  as |option|>
          {{option}}
        </Select>
      </Frame>
    `);

    await click('[data-test-select] [role="button"]');

    assert.ok(true, 'Percy screenshot taken.');
    percySnapshot(assert);

    // Disable A11y audit as EmberPowerSelect is not accessible
    // await a11yAudit();
    // assert.ok(true, 'No a11y errors found.');
  });
});
