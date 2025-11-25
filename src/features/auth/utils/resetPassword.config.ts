import type { ResetPasswordFormData } from '../types/auth.types';
import { validators, type ValidationRules } from './validation';

export type ResetPasswordFieldConfig = {
  name: keyof ResetPasswordFormData;
  label: string;
  type: 'password';
  placeholder: string;
};

export const resetPasswordFields: ResetPasswordFieldConfig[] = [
  {
    name: 'password',
    label: 'Password',
    type: 'password',
    placeholder: '••••••••',
  },
  {
    name: 'confirmPassword',
    label: 'Confirm Password',
    type: 'password',
    placeholder: '••••••••',
  },
];

export const resetPasswordValidationRules: ValidationRules<ResetPasswordFormData> =
  {
    password: [validators.required('Password'), validators.minLength(8)],
    confirmPassword: [
      validators.required('Please confirm your password'),
      validators.matchField('password', 'Passwords'),
    ],
  };
