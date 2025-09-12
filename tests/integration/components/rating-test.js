import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-qunit';
import { getRootElement, render } from '@ember/test-helpers';
import { percySnapshot } from 'ember-percy';
import a11yAudit from 'ember-a11y-testing/test-support/audit';
import hbs from 'htmlbars-inline-precompile';

module('Integration | Component | rating', function (hooks) {
  setupRenderingTest(hooks);

  test('Percy and a11y', async function (assert) {
    getRootElement().setAttribute('tabIndex', '0');
    await render(hbs`
      <Frame data-test-rating-container {{style padding="all-1.5"}}>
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

        <Heading {{style margin="top-2 bottom-1"}}>
          Medium Size
        </Heading>

        <Rating
          @size="medium"
          @rating={{0}}
          @count={{20}} />

        <Rating
          @size="medium"
          @rating={{0.5}}
          @count={{20}} />

        <Rating
          @size="medium"
          @rating={{1}}
          @count={{20}} />

        <Rating
          @size="medium"
          @rating={{1.5}}
          @count={{20}} />

        <Rating
          @size="medium"
          @rating={{1.9}}
          @count={{20}} />

        <Rating
          @size="medium"
          @rating={{2.4}}
          @count={{20}} />

        <Rating
          @size="medium"
          @rating={{3}}
          @count={{20}} />

        <Rating
          @size="medium"
          @rating={{3.499}}
          @count={{20}} />

        <Rating
          @size="medium"
          @rating={{4.5}}
          @count={{20}} />

        <Rating
          @size="medium"
          @rating={{5}}
          @count={{20}} />
      </Frame>
    `);

    assert.ok(true, 'Percy screenshot taken.');
    percySnapshot(assert);

    await a11yAudit('[data-test-rating-container]');
    assert.ok(true, 'No a11y errors found.');
  });

  test('Count gets shown', async function (assert) {
    await render(hbs`
      <Rating
        @rating={{4.4}}
        @count={{20}} />
    `);

    assert.equal(this.element.textContent.trim(), '(20)');
  });

  test('Percentage is correct', async function (assert) {
    await render(hbs`
      <Rating @rating={{4.4}} />
    `);

    assert.dom('[data-test-fill]').hasAttribute('style', 'width:90%');
  });
});
