import { module, test } from 'qunit';
import { percySnapshot } from 'ember-percy';
import { render, click, settled } from '@ember/test-helpers';
import hbs from 'htmlbars-inline-precompile';
import { setupRenderingTest } from 'ember-qunit';
import a11yAudit from 'ember-a11y-testing/test-support/audit';

module('Integration | Component | Form', function(hooks) {
  setupRenderingTest(hooks);

  test('Percy and a11y', async function(assert) {
    let onSubmit = async function() {
      let error = new Error('Error saving form');
      error.name = 'FormSubmit';
      throw error;
    };

    this.set('onSubmit', onSubmit);

    await render(hbs`
      <Frame @padding="all-1" @margin="all-1">
        <Form @onSubmit={{action this.onSubmit}} as |f|>
          <Field>
            <Label for="name">Name</Label>
            <TextInput
              @id="name"
              @value={{this.name}}
              @form={{f}}
              @requirements={{hash required=true}}
              @margin="bottom-1" />
          </Field>

          <Field>
            <Label for="email">Email</Label>
            <Instructions>We will never spam you, we promise.</Instructions>
            <TextInput
              @id="email"
              @value={{this.email}}
              @form={{f}}
              @requirements={{hash
                required=true
                email=true}}
              @margin="bottom-1" />
          </Field>

          <Field>
            <Checkbox
              @value={{this.terms}}
              @form={{f}}
              @requirements={{hash required=true}}>
              I agree to the terms
            </Checkbox>
          </Field>

          <Button
            @variant="brand-primary"
            @loading={{f.isLoading}}
            @type="submit"
            data-submit-button>
            Save Changes
          </Button>
        </Form>
      </Frame>

      <Frame @padding="all-1" @margin="all-1">
        <Form @onSubmit={{action this.onSubmit}} as |f|>
          <Field>
            <Label for="name2">Name</Label>
            <TextInput
              @id="name2"
              @value={{this.name}}
              @form={{f}}
              @margin="bottom-1" />
          </Field>

          <Button
            @variant="brand-primary"
            @loading={{f.isLoading}}
            @type="submit"
            data-submit-button-two>
            Save Changes
          </Button>
        </Form>
      </Frame>
    `);

    click('[data-submit-button-two]');

    await new Promise(resolve => {
      setTimeout(resolve, 300);
    });

    assert.ok(true, 'Percy screenshot taken.');
    percySnapshot(assert);

    await a11yAudit();
    assert.ok(true, 'No a11y errors found.');

    click('[data-submit-button]');
    await settled();

    await a11yAudit();
    assert.ok(true, 'No a11y errors found post submit.');
  });

  test('Validation error messages show after submit', async function(assert) {
    let onSubmit = async function() {};

    this.set('onSubmit', onSubmit);

    await render(hbs`
      <Frame @padding="all-1" @margin="all-1">
        <Form @onSubmit={{action this.onSubmit}} as |f|>
          <Field>
            <Label for="name">Name</Label>
            <TextInput
              @id="name"
              @value={{this.name}}
              @form={{f}}
              @requirements={{hash required=true}}
              @margin="bottom-1" />
          </Field>

          <Field>
            <Label for="email">Email</Label>
            <Instructions>We will never spam you, we promise.</Instructions>
            <TextInput
              @id="email"
              @value={{this.email}}
              @form={{f}}
              @requirements={{hash
                required=true
                email=true}}
              @margin="bottom-1" />
          </Field>

          <Field>
            <Checkbox
              @value={{this.terms}}
              @form={{f}}
              @requirements={{hash required=true}}>
              I agree to the terms
            </Checkbox>
          </Field>

          <Button
            @variant="brand-primary"
            @loading={{f.isLoading}}
            @type="submit"
            data-submit-button>
            Save Changes
          </Button>
        </Form>
      </Frame>
    `);

    click('[data-submit-button]');
    await settled();

    assert.dom('[data-test-input-error]').exists({ count: 3 });
  });

  test('Error returned from onSubmit shows', async function(assert) {
    let onSubmit = async function() {
      let error = new Error('Error saving form');
      error.name = 'FormSubmit';
      throw error;
    };

    this.set('onSubmit', onSubmit);

    await render(hbs`
      <Frame @padding="all-1" @margin="all-1">
        <Form @onSubmit={{action this.onSubmit}} as |f|>
          <Field>
            <Label for="name">Name</Label>
            <TextInput
              @id="name"
              @value={{this.name}}
              @form={{f}}
              @margin="bottom-1" />
          </Field>

          <Button
            @variant="brand-primary"
            @loading={{f.isLoading}}
            @type="submit"
            data-submit-button>
            Save Changes
          </Button>
        </Form>
      </Frame>
    `);

    click('[data-submit-button]');
    await settled();

    assert.dom('[data-test-form-error]').hasText('Error saving form');
  });

  test('Submit button shows loading state while onSubmit is in progress', async function(assert) {
    let onSubmit = async function() {
      return new Promise(resolve => {
        setTimeout(resolve, 1000);
      });
    };

    this.set('onSubmit', onSubmit);

    await render(hbs`
      <Frame @padding="all-1" @margin="all-1">
        <Form @onSubmit={{action this.onSubmit}} as |f|>
          <Button
            @variant="brand-primary"
            @loading={{f.isLoading}}
            @type="submit"
            data-submit-button>
            Save Changes
          </Button>
        </Form>
      </Frame>
    `);

    click('[data-submit-button]');
    await settled();

    assert.dom('[data-submit-button]').hasAttribute('data-loading', 'true');
  });

  test("Disabled inputs don't stop form from submitting", async function(assert) {
    let onSubmit = async function() {
      let error = new Error('Error saving form');
      error.name = 'FormSubmit';
      throw error;
    };

    this.set('onSubmit', onSubmit);

    await render(hbs`
      <Frame @padding="all-1" @margin="all-1">
        <Form @onSubmit={{action this.onSubmit}} as |f|>
          <Field>
            <Label for="name">Name</Label>
            <TextInput
              @id="name"
              @value={{this.name}}
              @requirements={{hash required=true}}
              @disabled={{true}}
              @form={{f}}
              @margin="bottom-1" />
          </Field>

          <Button
            @variant="brand-primary"
            @loading={{f.isLoading}}
            @type="submit"
            data-submit-button>
            Save Changes
          </Button>
        </Form>
      </Frame>
    `);

    click('[data-submit-button]');
    await settled();

    assert.dom('[data-test-form-error]').hasText('Error saving form');
  });

  test("Inputs removed after first render don't cause errors", async function(assert) {
    let onSubmit = async function() {
      let error = new Error('Error saving form');
      error.name = 'FormSubmit';
      throw error;
    };

    this.set('onSubmit', onSubmit);
    this.set('showInput', true);
    this.set('name', '');

    await render(hbs`
      <Frame @padding="all-1" @margin="all-1">
        <Form @onSubmit={{action this.onSubmit}} as |f|>
          {{#if this.showInput}}
            <Field>
              <Label for="name">Name</Label>
              <TextInput
                @id="name"
                @value={{this.name}}
                @requirements={{hash required=true}}
                @form={{f}}
                @margin="bottom-1" />
            </Field>
          {{/if}}

          <Button
            @variant="brand-primary"
            @loading={{f.isLoading}}
            @type="submit"
            data-submit-button>
            Save Changes
          </Button>
        </Form>
      </Frame>
    `);

    this.set('showInput', false);

    await click('[data-submit-button]');
    await settled();

    assert.dom('[data-test-form-error]').hasText('Error saving form');
  });
});
