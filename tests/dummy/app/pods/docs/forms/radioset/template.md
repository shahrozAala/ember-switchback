# Radioset

Renders a list of radio options.

## Basic Usage

{{docs/forms/radioset/basic-usage}}

## Block Usage

Compose radios with additional text and revealing elements for more complex interactions.

{{docs/forms/radioset/block-usage}}


## Arguments

### disabled
`{boolean} true |`**`false`**

Disables the entire Radioset, or just an individual option.

{{docs/forms/radioset/argument-disabled}}


### errorMessages
`{object}`

An object providing custom error messages to show when validation fails.


### margin
`{string} '{device?}:{side}-{size}'`

Utility argument. Adds margin to the component. See the {{link-to "grid" "docs.scales.grid"}} docs.


### maxWidth
`{string}`

Utility argument. Sets a maximum width for the Radioset or Option.


### onChange
`{closure-action}`

Called when the user selects an option.


### requirements
`{object}`

Object describing which validations to run on the value.


### value
`{any}`

Assigns a value to to the Radioset and Option. When the Option is selected the value of the Radioset will be mutated to the value of that Option.
