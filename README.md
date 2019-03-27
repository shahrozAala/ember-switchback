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
