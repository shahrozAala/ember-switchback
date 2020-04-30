# Popup

Shows a popup window attached to an element. If the window is resized the Popup will recalculate its position.

## Basic Usage

{{docs/modals/popup/basic-usage}}


## Arguments

### enableArrow
`{boolean} `**`false`**` | true`

If the popup should have an arrow pointing towards its target.

{{docs/modals/popup/argument-enable-arrow}}


### onDismiss
`{closure-action}`

This action gets called after the Popup is closed.


### placement
`{string} `**`bottom`**

Where you want to position the Popup relative to the target. Possible options are:

```
  auto
  auto-start
  auto-end
  top
  top-start
  top-end
  bottom
  bottom-start
  bottom-end
  right
  right-start
  right-end
  left
  left-start
  left-end
```

### relativeTo
`{DOMElement | string}`

The DOM element that this popup needs to be positioned relative to. If you pass in a string it will be used as a query selector and the first dom node returned will be used.


### show
`{boolean} `**`true`**` | false`

When set to true the Popup will be rendered.


### spacing
`{number} `**`8`**`

How much empty space to put between the Popup and its target.


## Yields

### close
`{closure-action}`

Call this action to manually hide the Popup.
