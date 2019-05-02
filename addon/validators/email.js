import { isEmpty } from '@ember/utils';

export function email(value, email) {
  const emailPattern = /^\S+@\S+\.\S+$/;

  const validatorIsDisabled = !email;
  const noValueToValidate = isEmpty(value);
  const validValue = emailPattern.exec(value) && value.indexOf(',') === -1;

  return validatorIsDisabled || noValueToValidate || validValue;
}

export default {
  param: 'email',
  error: {
    key: 'error.validator.email',
    message: 'Invalid email.',
  },
  validate: email,
};
