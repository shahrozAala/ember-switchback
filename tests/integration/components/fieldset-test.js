import { module, test } from 'qunit';
import { percySnapshot } from 'ember-percy';
import { render, focus, blur, settled } from '@ember/test-helpers';
import hbs from 'htmlbars-inline-precompile';
import { setupRenderingTest } from 'ember-qunit';
import { a11yAudit } from 'ember-a11y-testing/test-support';

module('Integration | Component | Fieldset', function (hooks) {
  setupRenderingTest(hooks);

  test('Percy and a11y', async function (assert) {
    this.setProperties({
      number: '',
      expiry: '',
      vcc: '',
      country: '',
      onchange: () => {},
      options: ['Canada', 'United States', 'Mexico'],
    });

    await render(hbs`
      <Switchback />
      <Frame data-test-fieldset-container {{style padding="all-1" margin="all-1"}}>
        <Label for="cardnumber">Credit card</Label>
        <Fieldset {{style margin="bottom-1"}} as |g|>
          <g.Row>
            <TextInput
              @id="cardnumber"
              @value={{this.number}}
              @onChange={{fn (mut this.number)}}
              @form={{f}}
              @group={{g}}
              @requirements={{hash required=true}}
              @errorMessages={{hash required="Please enter a card number"}}
              @label="Card number"
              placeholder="1234 1234 1234 1234"
              data-validation-card />
          </g.Row>
          <g.Row>
            <TextInput
              @value={{this.expiry}}
              @onChange={{fn (mut this.expiry)}}
              @form={{f}}
              @group={{g}}
              @requirements={{hash required=true}}
              @errorMessages={{hash required="Please enter an expiry date"}}
              @label="Expiry"
              placeholder="MM / YY" />
            <TextInput
              @value={{this.vcc}}
              @onChange={{fn (mut this.vcc)}}
              @form={{f}}
              @group={{g}}
              @requirements={{hash required=true}}
              @errorMessages={{hash required="Please enter the card cvv"}}
              @label="CVV"
              placeholder="CVV" />
          </g.Row>
          <g.Row>
            <Select
              @value={{this.country}}
              @onChange={{action this.onchange}}
              @form={{f}}
              @group={{g}}
              @options={{this.options}}
              @placeholder="Country"
              @requirements={{hash required=true}} as |option|>
              {{option}}
            </Select>
          </g.Row>
        </Fieldset>
      </Frame>
    `);

    focus('[data-validation-card]');

    await settled();

    blur('[data-validation-card]');

    await settled();

    assert.ok(true, 'Percy screenshot taken.');
    percySnapshot(assert);

    await a11yAudit('[data-test-fieldset-container]');
    assert.ok(true, 'No a11y errors found.');
  });
});
