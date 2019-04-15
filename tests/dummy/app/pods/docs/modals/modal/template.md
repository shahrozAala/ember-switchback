# Modal

A modal dialog. When the modal is shown it sets focus to itself and traps focus so it cannot leave the modal via tabbing.

## Basic Usage

When you invoke the `Modal` any content inside of it will appear inside the modal.

{{docs/modals/modal/basic-usage}}

Notice that we place the `<Close>` component at the very end. This is to ensure it is the last object in the tab order.

## Accessibility

If you are not using any of the prebuilt modal layouts, then you MUST have a heading inside the modal with the yielded `labelledbyId` assigned to its `id` attribute. The heading does not need to be visible, but it must exist. For screen readers the content of the heading will get read out loud as soon as the modal opens so they understand what just happened.

## Arguments

### closeOnEsc
`{boolean} `**`true`**` | false`

If set to false the user will not be able to close the modal by clicking on the overlay or pressing the `esc` key.

### onClose
`{closure-action}`

This action gets called after the modal has been closed via the yielded `close` action, via the user pressing `esc`, or the user clicking on the overlay. `onClose` will be passed an options object with the following properties:

- `cancelled` This indicates if the user cancelled the modal by pressing either esc or clicking on the overlay.

### maxWidth
`{number} '10 | 12 | 14 | 16 | 18 | 20 | 25 | 30 | `**`35`**` | 40 | 45 | 50 | 55 | 60 | '`

Utility argument. The maximum width in `rem` that the modal is allowed to expand to.

### minWidth
`{number} '`**`20`**`'`

The minimum width in `rem` that the modal is allowed to go before it goes full screen to maximizes screen usage.

### padding
`{string} '{device?}:{side}-{size}'`

Utility argument. Adds padding inside the modal. See the {{link-to "grid" "docs.scales.grid"}} docs for detailed usage instructions.


## Yields

### close
`{closure-action}`

This action can be used to close the modal and animate it out. After the animation is done playing the `onClose` action will be called.

### labelledbyId
`{string}`

This is the id that needs to be set to an element that can be considered the title of the modal.
