import Component from '@glimmer/component';

export default class ModalsLayoutDefault extends Component {
  modalStub = {
    labelledbyId: 'stub',
    close: function () {
      return;
    },
  };
}
