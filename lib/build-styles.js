/* eslint-env node */
'use strict';

const BroccoliPlugin = require('broccoli-plugin');
const path = require('path');
const fs = require('fs-extra');
const buildMargin = require('./build-margin');
const buildPadding = require('./build-padding');

module.exports = function buildStyles(addon) {
  let switchbackAddon;

  if (addon.pkg.name === '@outdoorsyco/ember-switchback') {
    switchbackAddon = addon;
  } else {
    switchbackAddon = addon.findOwnAddonByName('@outdoorsyco/ember-switchback');
  }

  /**
   * Pass in the module configuration file from the app including Switchback
   * so we know which styling modules to include.
   */
  return new BuildSwitchbackPlugin([switchbackAddon.appPath, switchbackAddon.switchbackPath], {
    switchbackConfig: switchbackAddon.switchbackConfig,
  });
};

class BuildSwitchbackPlugin extends BroccoliPlugin {
  constructor(inputTrees, options) {
    super(inputTrees, options);
    this.switchbackConfig = options.switchbackConfig;
  }

  build() {
    let styles = buildStyles(this.switchbackConfig, this);
    let outputPath = path.join(this.outputPath, 'ember-switchback.scss');

    fs.writeFileSync(outputPath, styles);
  }
}

function buildStyles(config) {
  let styles = [buildPadding(config), buildMargin(config)];
  return styles.join(' ');
}
