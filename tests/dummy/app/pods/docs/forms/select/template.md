# Select

A select input based on ember-power-select.


## Basic Usage

{{docs/forms/select/basic-usage}}


## Arguments

### disabled
`{boolean} true |`**`false`**

Disables the select.

{{docs/forms/select/argument-disabled}}


### errorMessages
`{object}`

An object providing custom error messages to show when validation fails.


### loading
`{boolean}`

Shows a loading spinner next to placeholder text if set to true and there is no value assigned to the select. Should be used to indicate the options are currently being fetched.

{{docs/forms/select/argument-loading}}


### margin
`{string} '{device?}:{side}-{size}'`

Utility argument. Adds margin to the component. See the {{link-to "grid" "docs.scales.grid"}} docs.


### maxWidth
`{string}`

Utility argument. Sets a maximum width for the Select.


### onChange
`{closure-action}`

Called when the user selects an option.


### placeholder
`{closure-action}`

The placeholder text to show when no option is selected.


### requirements
`{object}`

Object describing which validations to run on the value.


### searchEnabled
`{boolean}`

Set to true to show a search input on the select window.

### searchField
`{object}`

If the options passed in are not strings, then `searchField` controls which of the fields on the individual option object is used for filtering.


### size
`{string} '`**`medium`**`| large'`

Controls the size of the Select.

{{docs/forms/select/argument-size}}


### value
`{any}`

The current option that is selected.


## Translations

The following keys are used by Select to look up translations:

- `form.select.no-results`: No results found.
