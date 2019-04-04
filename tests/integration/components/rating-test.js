import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { render } from '@ember/test-helpers';
import { percySnapshot } from 'ember-percy';
import a11yAudit from 'ember-a11y-testing/test-support/audit';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | rating', function(hooks) {
  setupRenderingTest(hooks);

  test('Percy and a11y', async function(assert) {
    await render(hbs`
      <Frame @padding="all-1.5">
        <Rating
          @rating={{0}}
          @count={{20}} />

        <Rating
          @rating={{0.5}}
          @count={{20}} />

        <Rating
          @rating={{1}}
          @count={{20}} />

        <Rating
          @rating={{1.5}}
          @count={{20}} />

        <Rating
          @rating={{1.9}}
          @count={{20}} />

        <Rating
          @rating={{2.4}}
          @count={{20}} />

        <Rating
          @rating={{3}}
          @count={{20}} />

        <Rating
          @rating={{3.499}}
          @count={{20}} />

        <Rating
          @rating={{4.5}}
          @count={{20}} />

        <Rating
          @rating={{5}}
          @count={{20}} />
      </Frame>
    `);

    // Ensures modal is done animating in when we take screenshot
    await new Promise(resolve => setTimeout(resolve, 200));

    assert.ok(true, 'Percy screenshot taken.');
    percySnapshot(assert);

    await a11yAudit();
    assert.ok(true, 'No a11y errors found.');
  });

  test('Count gets shown', async function(assert) {
    await render(hbs`
      <Rating
        @rating={{4.4}}
        @count={{20}} />
    `);

    assert.equal(this.element.textContent.trim(), '(20)');
  });

  test('Percentage is correct', async function(assert) {
    await render(hbs`
      <Rating @rating={{4.4}} />
    `);

    assert.dom('[data-test-fill]').hasAttribute('style', 'width:90%');
  });
});
