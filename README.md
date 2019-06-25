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
