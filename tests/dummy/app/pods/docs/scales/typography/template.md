# Typography Introduction

## Default font

The default font stack is set to use system fonts:

`-apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif, Apple Color Emoji, Segoe UI Emoji, Segoe UI Symbol;`


## Customzing the default font

To switch out the font family you can override the Lighthouse theme via the consuming app's `ember-cli-build.js`:

```
cssModules: {
  virtualModules: {
    "theme": {
      "fontFamily": "Comic Sans, sans-serif;"
    }
  }
```

