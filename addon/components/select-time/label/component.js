import Component from '@glimmer/component';

/**
 * Renders the default label for SelectTime by converting
 * seconds into a human readable label.
 *
 * @private
 */
export default class SelectTime extends Component {
  get label() {
    let date = new Date(Date.UTC(null));
    date.setSeconds(this.args.seconds + this.args.timezoneOffset);

    return new Intl.DateTimeFormat(undefined, {
      hour: 'numeric',
      minute: 'numeric',
    }).format(date);
  }
}
