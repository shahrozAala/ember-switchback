import colorPalettes from '@outdoorsyco/ember-lighthouse/styles/color';
import Controller from '@ember/controller';

export default class ColorsController extends Controller {
  get colorSets() {
    let colors = [];

    for (var key in colorPalettes) {
      let name = key.slice(0, -3);
      let level = key.slice(-3);
      let colorSet = colors.find(item => {
        return item[0].name === name;
      });

      if (!colorSet) {
        colorSet = [];
        colors.push(colorSet);
      }

      colorSet.push({
        name: name,
        level: level,
        hsl: colorPalettes[key],
      });
    }

    return colors;
  }
}
