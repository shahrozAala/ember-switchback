# Toggle

Renders a native-style toggle.

## Basic Usage

{{docs/forms/toggle/basic-usage}}


## Arguments

### value
`{any}`

Assigns a value to to the Toggle. If the value is not of type `boolean`, `null`, or `undefined` then the toggle value will be begin as `false`.

{{docs/forms/toggle/argument-value}}


### disabled
`{boolean} `**`true`**` | false`

{{docs/forms/toggle/argument-disabled}}


### reverseLayout
`{boolean} `**`true`**` | false`

{{docs/forms/toggle/argument-reverse-layout}}


### onChange
`{closure-action}`

Called when the user clicks the Toggle.


### requirements
`{object}`

Object describing which validations to run on the value.


### errorMessages
`{object}`

An object providing custom error messages to show when validation fails.
