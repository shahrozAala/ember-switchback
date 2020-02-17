# Popup

Shows a popup window attached to an element. If the window is resized the Popup will recalculate its position.

## Basic Usage

{{docs/modals/popup/basic-usage}}


## Arguments

### align
`{string} `**`right`**` | left | center`

How you want to align the Popup horizontally relative to the target.


### onDismiss
`{closure-action}`

This action gets called after the Popup is closed.


### relativeTo
`{DOMElement | string}`

The DOM element that this popup needs to be positioned relative to. If you pass in a string it will be used as a query selector and the first dom node returned will be used.


### show
`{boolean} `**`true`**` | false`

When set to true the Popup will be rendered.


## Yields

### close
`{closure-action}`

Call this action to manually hide the Popup.
