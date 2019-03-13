# Typography

There are five possible font size/weight combinations you can use. The 200 font style is used for body text while 600 and higher should only be used very selectively for high impact headings.

## Type Scale

{{#each fontOptions as |type index|}}
  <div local-class="type-sample" style="font: {{type.font}}">
    {{type.level}}: The quick brown fox jumps over the lazy dog. How vexingly quick daft zebras jump! Jived fox nymph grabs quick waltz.
  </div>
{{/each}}


## Using in Code

To make use of these font presets in your code simply import them in your css module file:

```css
@value font300 from 'ember-lighthouse/styles/typography';

.className {
  shadow: font300;
}
```


## Default Font

The font stack for 100 to 500 makes use of system fonts:

`-apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif, Apple Color Emoji, Segoe UI Emoji, Segoe UI Symbol;`

To switch out the font family stack you can override the Lighthouse theme via the consuming app's `ember-cli-build.js`:

```
cssModules: {
  virtualModules: {
    "theme": {
      "fontFamily": "Comic Sans, sans-serif;"
    }
  }
```

Headings 600-700 makes use of a custom font called Sentinel which is **not** loaded by default. You can tell lighthouse to load the Sentinel font files via the the consuming app's `ember-cli-build.js`:

```
'ember-lighthouse': {
  includeSentinel: true
}
```

