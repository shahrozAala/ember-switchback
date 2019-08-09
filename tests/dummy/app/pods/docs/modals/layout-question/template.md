# Layout::Modal::Question
A prebuilt layout used by the `Prompt` service's `question` method. It is designs to simplify asking a polar question. Because this layout is not intended to be used via handlebars, all data gets passed in via a single `data` argument.

<aside>
This component should not be used directly. See the {{link-to "prompt service" "docs.modals.prompts"}} for instructions on how to invoke it via the `question` method.
</aside>


## Basic Usage

{{docs/modals/layout-question/basic-usage}}


## Arguments

### data
`{object}`

The data to display gets passed in via an object with the following structure:

- **iconUrl** - Url for a square image to display at the top.
- **title** - The question that this modal is asking.
- **description** - Gets displayed directly below the title and should expand on the title with less important but related information.
- **accept** - Properties used by the accept button.
  - **label** - Label of the button.
  - **variant** - Variant to assign to the button.
- **cancel** - Properties used by the cancel button.
  - **label** - Label of the button.
  - **variant** - Variant to assign to the button.

### modal
`{object}`

The data yielded by the parent `Modal` component must be passed into the layout via this argument.
