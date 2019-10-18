import { module, test } from 'qunit';
import { percySnapshot } from 'ember-percy';
import { render, focus, settled, typeIn } from '@ember/test-helpers';
import hbs from 'htmlbars-inline-precompile';
import { setupRenderingTest } from 'ember-qunit';
import a11yAudit from 'ember-a11y-testing/test-support/audit';

module('Integration | Component | TextInput + TextareaInput', function(hooks) {
  setupRenderingTest(hooks);

  test('Percy and a11y', async function(assert) {
    this.set('emptyValue', '');
    this.set('value', '20.00');

    await render(hbs`
      <Frame @padding="all-1" @margin="all-1">
        <TextInput
          @value={{this.emptyValue}}
          @onChange={{fn (mut this.emptyValue)}}
          @size="small"
          aria-label="small"
          placeholder="small" />

        <br />

        <TextInput
          @value={{this.emptyValue}}
          @onChange={{fn (mut this.emptyValue)}}
          @size="medium"
          aria-label="medium"
          placeholder="medium"
          data-focus-input />

        <br />

        <TextInput
          @value={{this.emptyValue}}
          @onChange={{fn (mut this.emptyValue)}}
          @size="large"
          aria-label="large"
          placeholder="large" />

        <br />

        <TextInput
          @value={{this.value}}
          @onChange={{fn (mut this.value)}}
          @size="small"
          @unit="per day"
          aria-label="small"
          placeholder="small" />

        <br />

        <TextInput
          @value={{this.value}}
          @onChange={{fn (mut this.value)}}
          @size="medium"
          @unit="per day"
          aria-label="medium"
          placeholder="medium" />

        <br />

        <TextInput
          @value={{this.value}}
          @onChange={{fn (mut this.value)}}
          @size="large"
          @unit="per day"
          aria-label="large"
          placeholder="large" />

        <br />

        <TextInput
          @value={{this.emptyValue}}
          @onChange={{fn (mut this.emptyValue)}}
          @requirements={{hash required=true}}
          aria-label="large"
          placeholder="large"
          data-validation-input />

        <br />

        <TextareaInput
          @value={{this.emptyValue}}
          @onChange={{fn (mut this.emptyValue)}}
          @size="small"
          aria-label="small"
          placeholder="small" />

        <br />

        <TextareaInput
          @value={{this.emptyValue}}
          @onChange={{fn (mut this.emptyValue)}}
          @size="medium"
          aria-label="medium"
          placeholder="medium" />

        <br />

        <TextareaInput
          @value={{this.emptyValue}}
          @onChange={{fn (mut this.emptyValue)}}
          @size="large"
          aria-label="large"
          placeholder="large" />

        <br />

        <TextareaInput
          @value={{this.emptyValue}}
          @onChange={{fn (mut this.emptyValue)}}
          @requirements={{hash required=true}}
          aria-label="large"
          placeholder="large"
          data-validation-textarea />

        <br />

        <TextareaInput
          @value={{this.value}}
          @onChange={{fn (mut this.value)}}
          @size="medium"
          aria-label="medium"
          placeholder="medium"
          data-test-textarea-block-footer as |t|>
          <t.Footer>
            <Button @variant="brand-primary">
              Send Message
            </Button>
          </t.Footer>
        </TextareaInput>

        <br />

        <TextareaInput
          @value={{this.value}}
          @onChange={{fn (mut this.value)}}
          @size="medium"
          aria-label="medium"
          placeholder="medium"
          data-test-textarea-block-footer as |t|>
          <t.Footer {{style background="blue400" padding="all-2"}}>
            <Button>
              Send Message
            </Button>
          </t.Footer>
        </TextareaInput>

        <br />

        <TextareaInput
          @value={{this.emptyValue}}
          @onChange={{fn (mut this.emptyValue)}}
          aria-label="large"
          placeholder="large"
          data-test-textarea-block>
          <Text {{style padding="all-1"}}>
            A message for the user to see.
          </Text>
        </TextareaInput>
      </Frame>
    `);

    focus('[data-validation-input]');
    focus('[data-validation-textarea]');
    focus('[data-focus-input]');

    await settled();

    assert.ok(true, 'Percy screenshot taken.');
    percySnapshot(assert);

    await a11yAudit();
    assert.ok(true, 'No a11y errors found.');
  });

  test('The value binds', async function(assert) {
    this.set('value', 'some value');

    await render(hbs`
      <TextInput
        @value={{this.value}}
        aria-label="medium" />
      <TextareaInput
        @value={{this.value}}
        @onChange={{fn (mut this.value)}}
        aria-label="medium" />
    `);

    assert.dom('input').hasValue('some value');
    assert.dom('textarea').hasValue('some value');

    this.set('value', 'some new value');

    assert.dom('input').hasValue('some new value');
    assert.dom('textarea').hasValue('some new value');
  });

  test('@onChange works', async function(assert) {
    let onChangeNoAction = function() {
      return;
    };

    let onChange = function(value) {
      this.set('value', value);
    };

    this.set('value', '');
    this.set('onChange', onChangeNoAction);

    await render(hbs`
      <TextInput
        @value={{this.value}}
        @onChange={{action this.onChange}}
        aria-label="medium"
        data-test-input />
      <TextareaInput
        @value={{this.value}}
        @onChange={{action this.onChange}}
        aria-label="medium"
        data-test-textarea />
    `);

    await typeIn('[data-test-input]', 'd-');
    await typeIn('[data-test-textarea]', 'd-');

    assert.equal(this.value, '');

    this.set('onChange', onChange);

    await typeIn('[data-test-input]', 'input-');
    await typeIn('[data-test-textarea]', 'textarea');

    assert.dom('input').hasValue('d-input-textarea');
    assert.dom('textarea').hasValue('d-input-textarea');
  });
});
