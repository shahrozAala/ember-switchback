# Prompt Service

A service that allows you to programmatically prompt the user for information via a modal.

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

Shows a component inside a modal and returns a promise. If the promise resolves the user successfully completed the interaction. If you receive a rejection it means they cancelled it.

{{docs/modals/prompts/method-show}}

The `show` method takes three arguments:

- component {string} - The name of the component you want to render into the modal.
- data {object} - Any data you want to pass in to the component.
- options {object} - Any modal arguments you want to assign to the modal instance.

The component that you passed in will receive three arguments:

- data {object} - The data you provided to the show method.
- modal {object} - The context data yielded by the wrapping `<Modal>`.
- accept {closure-action} - Closes the modal and resolve the prompt as a success.
- cancel {closure-action} - Closes the modal and rejects the prompt as unsuccessful.
