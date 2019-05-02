import { isEmpty } from '@ember/utils';

export function min(value, min) {
  const validatorIsDisabled = !min;
  const noValueToValidate = isEmpty(value);
  const validValue = parseFloat(value) >= parseFloat(min);

  return validatorIsDisabled || noValueToValidate || validValue;
}

export default {
  param: 'min',
  error: {
    key: 'error.validator.min',
    message: 'This must be %@ or higher.',
  },
  validate: min,
};
