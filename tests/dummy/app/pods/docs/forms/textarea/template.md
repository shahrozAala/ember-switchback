# TextareaInput

A textarea component.

## Basic Usage

{{docs/forms/textarea/basic-usage}}

## Block Usage

{{docs/forms/textarea/block-usage}}


## Arguments

### disabled
`{boolean} true |`**`false`**

Disables the textarea.

{{docs/forms/textarea/argument-disabled}}

### errorMessages
`{object}`

Object providing overrides to the default error messages from the requirements.

### maxWidth
`{number}`

Constrains the width of the textarea. Can be any valid value from the grid options.

### label
`{string}`

The string to use for the label if no `<Label>` is used.

### requirements
`{object}`

Object describing the rules this textarea must be validated against.

### rows
`{number}`

Controls the height of the textarea by indicating how may rows of text it should be tall. There is still a minimum height of 5 rem.

{{docs/forms/textarea/argument-rows}}

### size
`{string} '`**`medium`**`| large'`

The size of the textarea.

{{docs/forms/textarea/argument-size}}


### value
`{string}`

The value the input should bind to.
