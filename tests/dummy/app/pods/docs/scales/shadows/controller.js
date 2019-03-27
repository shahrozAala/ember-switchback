import shadowPalettes from '@outdoorsyco/ember-switchback/styles/shadow';
import Controller from '@ember/controller';

export default class ColorsController extends Controller {
  get shadowSets() {
    let shadows = [];

    for (var key in shadowPalettes) {
      if (key.search('Shadow') === -1) {
        continue;
      }

      let name = key.slice(0, key.search('Shadow'));
      let level = key.slice(-3);
      let shadowSet = shadows.find(item => {
        return item[0].name === name;
      });

      if (!shadowSet) {
        shadowSet = [];
        shadows.push(shadowSet);
      }

      shadowSet.push({
        name: name,
        level: level,
        boxShadow: shadowPalettes[key],
      });
    }

    return shadows;
  }
}
