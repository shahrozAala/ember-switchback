# Checkbox

Renders a checkbox.

## Basic Usage

{{docs/forms/checkbox/basic-usage}}


## Arguments

### disabled
`{boolean} true |`**`false`**

{{docs/forms/checkbox/argument-disabled}}


### errorMessages
`{object}`

An object providing custom error messages to show when validation fails.


### margin
`{string} '{device?}:{side}-{size}'`

Utility argument. Adds margin to the component. See the {{link-to "grid" "docs.scales.grid"}} docs.


### maxWidth
`{string}`

Utility argument. Sets a maximum width for the Checkbox.


### onChange
`{closure-action}`

Called when the user checks or unchecks the checkbox.


### requirements
`{object}`

Object describing which validations to run on the value.


### value
`{any}`

Assigns a value to to the Checkbox. If the value is not of type `boolean`, `null`, or `undefined` then the checkbox value will be considered `indeterminate`.

{{docs/forms/checkbox/argument-value}}
