import { isEmpty } from '@ember/utils';
import { assert } from '@ember/debug';

export function min(value, min) {
  const validatorIsDisabled = typeof min === 'undefined';
  const isValidRequirementValue = !isNaN(parseFloat(min));
  const noValueToValidate = isEmpty(value);
  const validValue = parseFloat(value) >= parseFloat(min);

  assert('min value is valid', validatorIsDisabled || isValidRequirementValue);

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
