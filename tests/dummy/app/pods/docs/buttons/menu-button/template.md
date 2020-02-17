# MenuButton

A button that show a menu of options that trigger actions when pressed. The list will appear either in a `Popup` by the button (desktop) or in a `Slideup` (mobile).


## Basic Usage

{{docs/buttons/menu-button/basic-usage}}


## Arguments

### options
`{array}`

An array containing the options to display.


## Yields

### Button
`{component}`

An instance of `Button` that will show the options when pressed. If you use only an icon you need to assign a label to the button via the `aria-label` attribute.

### Options
`{component}`

The window that will show the options. The `Options` component will yield once for each of the options:

**option** `any` An option from the options array. Use this to display the label and connect the action to the individual option.

**close** `action` Call this action to close the window. This MUST be called by the action that is called when the user clicks on an option or the window will not be closed.

### Option
`{component}`

Use this to display each option.
