import Component from '@ember/component';
import styles from 'ember-lighthouse/styles/breakpoints';

export default class Button extends Component {
  get breakpoints() {
    return styles;
  }
}
