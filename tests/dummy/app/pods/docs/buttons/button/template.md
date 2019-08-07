# Button

A button that allows you to use it as a traditional button or as a link styled to look like a button.

## Basic Usage

The most basic invocation looks like this:

{{docs/buttons/button/basic-usage}}

## Including an icon

You can include an icon before the button label with an SVG.

{{docs/buttons/button/icon-usage}}


## Variants

### default

General button to be used in most circumstances.

{{docs/buttons/button/variant-default}}

### primary

The primary action of the page. There should generally only be one of these on the page.

{{docs/buttons/button/variant-primary}}

### text

{{docs/buttons/button/variant-text}}

### dangerous

Used when clicking the button performs a destructive action.

{{docs/buttons/button/variant-dangerous}}

### red

Used for sharing.

{{docs/buttons/button/variant-red}}


## Arguments

### disabled
`{boolean} true |`**`false`**

Disables the button and prevents the action from working.

{{docs/buttons/button/argument-disabled}}

### errored
`{boolean} true |`**`false`**

Sets the button to an errored state.

{{docs/buttons/button/argument-errored}}

### focused
`{boolean} true |`**`false`**

Sets the button to a focused state.

{{docs/buttons/button/argument-focused}}

### loading
`{boolean} true |`**`false`**

Sets the button to an loading state. This also disables the button.

{{docs/buttons/button/argument-loading}}

### margin
`{string} '{device?}:{side}-{size}'`

Utility argument. Adds margin to the component. See the {{link-to "grid" "docs.scales.grid"}} docs.

### size
`{string} 'small |`**`medium`**`| large'`

Controls the size of the button.

{{docs/buttons/button/argument-size}}

### tagName
`{string} '`**`button`**`| a | span'`

Controls the tag used by the button.

### variant
`{string} '`**`default`**`| primary | dangerous'`

Sets the aesthetic style of the button.

### width
`{string} '`**`auto`**` | full'`

Utility argument. Controls how wide the button is. `auto` will grow to fit the content and `full` will be as wide as possible.

{{docs/buttons/button/argument-width}}
