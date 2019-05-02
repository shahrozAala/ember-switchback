import Component, { tracked } from 'sparkles-component';
import { timeout } from 'ember-concurrency';
import { task } from 'ember-concurrency-decorators';

// BEGIN-SNIPPET form-basic-usage.js
export default class FormBasicUsageComponent extends Component {
  @tracked value;

  @task
  onSubmit = function*() {
    yield timeout(1000);
    throw new Error('Error saving form');
  };
}
// END-SNIPPET
