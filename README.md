# #ember-switchback

Documentation can be found [here](https://outdoorsy.github.io/ember-switchback/versions/master/)

## Configuring Prettier

Install the `Prettier` addon for VScode and switch the `prettier.eslintIntegration` and `prettier.eslintIntegration` settings to true.

You may also need to add

````json
"[handlebars]": {
  "editor.formatOnSave": false
}```

to VSCode's `settings.json` file to prevent handlebars files from being formatted.
````

See https://github.com/prettier/prettier-vscode/issues/323

## Releasing and publishing docs

### New version

- Bump version in package.json following semantic versioning.
- Push to github
- Create a new release via Github with the same version as package.json. This will run tests and publish a new version to NPM.
- Do a pull
- Run `ember deploy production` to deploy updated docs.

### Beta feature

You can do a `ember-deploy-production` at any time on a branch to deploy a version of the docs to production. The branch name will show up as a version you can select.

### Debugging the Build

#### In vscode 
Open up **Preferences > Settings** and in the search box type in "node debug". Under the Extensions tab there should be one extension titled "Node debug". From here, click the first box: **Debug > Node: Auto Attach** and set the drop down to "on".

Add a breakpoint in the index.js file. 

In the vscode terminal run

```
node --inspect node_modules/ember-cli/bin/ember build
```

Running the broccoli debug will give you debug information at built time also.
```
  BROCCOLI_DEBUG=ember-switchback:* ember build
```
