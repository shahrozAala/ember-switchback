# Prompt Service

A service that allows you to programmatically prompt the user for information via a modal. When a prompt is shown it returns a promise.

 Depending on the method used to show the prompt, it will either render a pre-built layout or allow you to specify the component you want to render yourself. Either way, these components will be given `accept` or `cancel` methods which can be used to resolve the promise. Any data passed to these methods will be available on the resolved object:

- status {string} - Either `resolved` or `rejected` based on if the user accept or cancelled.
- response {any} - The data that was passed to the `accept` or `cancel` methods when they were invoked.

Use the status to take different actions depending on the prompt's outcome.

## Methods

### question (data, options)

Shows a prompt asking the user a polar question. Takes care of all the formatting for quick and easy questions.

{{docs/modals/prompts/method-question}}

The `question` method takes two arguments:

- data {object} - The content for the prompt. See {{link-to "Modal:Layout:Question" "docs.modals.layout-question"}} for a breakdown of the structure.
- options {object} - Any modal arguments you want to assign to the modal instance.


### inform (data, options)

Shows a modal to inform a user of information they need to know before continuing.

{{docs/modals/prompts/method-inform}}

The `question` method takes two arguments:

- data {object} - The content for the prompt. See {{link-to "Modal:Layout:Inform" "docs.modals.layout-question"}} for a breakdown of the structure.
- options {object} - Any modal arguments you want to assign to the modal instance.


### show (component, data, options)

Shows a component of your choice inside the modal.

{{docs/modals/prompts/method-show}}

The `show` method takes three arguments:

- component {string} - The name of the component you want to render into the modal.
- data {object} - Any data you want to pass in to the component.
- options {object} - Any modal arguments you want to assign to the modal instance.

The component that you passed in will receive three arguments:

- data {object} - The data you provided to the show method.
- modal {object} - The context data yielded by the wrapping `<Modal>`.
- accept {closure-action} - Closes the modal and resolve the prompt with a status of `resolved`.
- cancel {closure-action} - Closes the modal and rejects the prompt with a status of `rejected`.
