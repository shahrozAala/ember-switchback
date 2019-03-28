import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import getTabableElements from '@outdoorsyco/ember-switchback/utils/get-tabable-elements';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | Button', function(hooks) {
  setupRenderingTest(hooks);

  test('Gets correct tabbable elements', async function(assert) {
    await render(hbs`
      <div data-test-element>
        <input />
        <textarea />
        <button>Label</button>
        <div tabindex="0">Div</div>
        <div tabindex="1">Div</div>

        <input disabled />
        <textarea disabled />
        <button disabled>button</button>
        <div tabindex="-1">Div</div>
        </div>
    `);

    const element = document.querySelectorAll('[data-test-element')[0];
    const tabbables = getTabableElements(element);

    assert.ok(tabbables.length === 5, 'Correct amount of tabbables found');
  });
});
