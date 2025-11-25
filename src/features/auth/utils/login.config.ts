import type { LoginFormData } from '../types/auth.types';
import { validators, type ValidationRules } from './validation';

export type LoginFieldConfig = {
  name: keyof LoginFormData;
  label: string;
  type: 'email' | 'password';
  placeholder: string;
};

export const loginFields: LoginFieldConfig[] = [
  {
    name: 'email',
    label: 'Email',
    type: 'email',
    placeholder: 'Enter your email address',
  },
  {
    name: 'password',
    label: 'Password',
    type: 'password',
    placeholder: '••••••••',
  },
];

export const loginValidationRules: ValidationRules<LoginFormData> = {
  email: [validators.required('Email'), validators.email()],
  password: [validators.required('Password')],
};
