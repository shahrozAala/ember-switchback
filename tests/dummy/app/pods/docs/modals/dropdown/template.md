# Dropdown

A wrapper component that makes it simple to show a `Popup` (desktop) or `Slideup` (mobile) when the user clicks or taps on a trigger element.

## Basic Usage

{{docs/modals/dropdown/basic-usage}}


## Arguments

### align
`{string} `**`right`**` | left | center`

If on desktop, how do you want to align the Popup horizontally relative to the target.


## Yields

### open
`{closure-action}`

Call this action to show the Popup or Slideup.


### isOpen
`{boolean}`

True if the dropdown is open and showing its contents.


### Container
`{component}`

Put the content you want to display inside this component. The Container component will yield the value of the `Popup` and `Slideup` components' yield.
