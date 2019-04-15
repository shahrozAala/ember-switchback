# Layout::Modal::Default

A prebuilt layout that should be used when constructing a custom modal. If you use the `Prompt` service's `show` method, this is the layout that you will be working with.

## Basic Usage

{{docs/modals/layout-default/basic-usage}}


## Arguments

### modal
`{object}`

The data yielded by the parent `Modal` component must be passed into the layout via this argument.

## Yields

### ActionBar
`{component}`

A contextual component used to wrap the action buttons of the modal. By default the buttons align to the left, but that can be changed via the `align` utility argument.

### Close
`{component}`

Contextual version of `Close`. Should be placed at the end of the modal to ensure it is the last item in the tab order.

### Heading
`{component}`

This should be the first item inside and the title of the modal must go in here. Screen readers will read this title as soon as the modal opens.

### P
`{component}`

A contextual `P` component that can be used to provide additional context to the heading. Should come directly after the `Heading`.
