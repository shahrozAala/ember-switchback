import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | style transform', function (hooks) {
  setupRenderingTest(hooks);

  test('classes gets applied to html element', async function (assert) {
    await render(hbs`
      <div
        data-test-element
        {{style text="bold font100"}} >
        text
      </div>
    `);

    assert.dom('[data-test-element]').hasClass('text-bold');
    assert.dom('[data-test-element]').hasClass('text-font100');
  });

  test('classes gets applied to component', async function (assert) {
    await render(hbs`
      <AstTestHelper
        data-test-element
        {{style
          text="bold font100"
          padding="all-1"
          margin="all-1 sm:all-0"}} >
        text
      </AstTestHelper>
    `);

    assert.dom('[data-test-element]').hasClass('text-bold');
    assert.dom('[data-test-element]').hasClass('text-font100');
    assert.dom('[data-test-element]').hasStyle({
      'font-weight': '700',
      'padding': '16px',
      'margin': '16px',
    });

    let element = document.querySelector('[data-test-element]');
    let classList = element.className.split(' ').filter(item => item);

    assert.equal(classList.length, 6);
  });

  test('classes gets gets merged into existing classes', async function (assert) {
    await render(hbs`
      <div
        class="test"
        data-test-element
        {{style text="bold font100"}}>
        text
      </div>
    `);

    assert.dom('[data-test-element]').hasClass('text-bold');
    assert.dom('[data-test-element]').hasClass('text-font100');
    assert.dom('[data-test-element]').hasClass('test');
  });

  test('local-class helper works with style concatting', async function (assert) {
    await render(hbs`
      <AstTestHelperTwo data-test-element>
        text
      </AstTestHelperTwo>
    `);

    assert.dom('[data-test-element]').hasClass('text-bold');
    assert.dom('[data-test-element]').hasClass('text-font100');
    assert.dom('[data-test-element]').hasClass('test');

    let element = document.querySelector('[data-test-element]');
    let classList = element.className.split(' ').filter(item => item);

    assert.equal(classList.length, 9);
  });

  test('local-class helper works with style', async function (assert) {
    await render(hbs`
      <AstTestHelperThree data-test-element>
        text
      </AstTestHelperThree>
    `);

    assert.dom('[data-test-element]').hasClass('text-bold');
    assert.dom('[data-test-element]').hasClass('text-font100');

    let element = document.querySelector('[data-test-element]');
    let classList = element.className.split(' ').filter(item => item);

    assert.equal(classList.length, 8);
  });

  test('local-class helper works with style when concatting', async function (assert) {
    await render(hbs`
      <AstTestHelperTwo data-test-element>
        text
      </AstTestHelperTwo>
    `);

    assert.dom('[data-test-element]').hasClass('text-bold');
    assert.dom('[data-test-element]').hasClass('text-font100');
    assert.dom('[data-test-element]').hasClass('test');

    let element = document.querySelector('[data-test-element]');
    let classList = element.className.split(' ').filter(item => item);

    assert.equal(classList.length, 9);
  });

  test('local-class helper works with style when no textNode', async function (assert) {
    await render(hbs`
      <AstTestHelperFour data-test-element>
        text
      </AstTestHelperFour>
    `);

    assert.dom('[data-test-element]').hasClass('margin-bottom-1');

    let element = document.querySelector('[data-test-element]');
    let classList = element.className.split(' ').filter(item => item);

    assert.equal(classList.length, 3);
  });
});
