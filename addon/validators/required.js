import { isEmpty } from '@ember/utils';

export function required(value, required) {
  const validatorIsDisabled = !required;
  const validValue = required && !isEmpty(value) && value;

  return validatorIsDisabled || validValue;
}

export default {
  param: 'required',
  error: {
    key: 'error.validator.required',
    message: 'Please fill this out.',
  },
  validate: required,
};
