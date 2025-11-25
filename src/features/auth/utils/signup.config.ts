import type { SignupFormData } from '../types/auth.types.ts';
import { validators, type ValidationRules } from './validation.ts';

export type FormFieldConfig = {
  name: keyof SignupFormData;
  label: string;
  type: 'email' | 'tel' | 'password' | 'text';
  placeholder: string;
  component?: 'input' | 'phone';
};

export const signupFields: FormFieldConfig[] = [
  {
    name: 'email',
    label: 'Email',
    type: 'email',
    placeholder: 'Enter your email address',
    component: 'input',
  },
  {
    name: 'mobile',
    label: 'Mobile',
    type: 'tel',
    placeholder: 'Enter Phone number',
    component: 'phone',
  },
  {
    name: 'password',
    label: 'Password',
    type: 'password',
    placeholder: '••••••••',
    component: 'input',
  },
  {
    name: 'confirmPassword',
    label: 'Confirm Password',
    type: 'password',
    placeholder: '••••••••',
    component: 'input',
  },
];

export const signupValidationRules: ValidationRules<SignupFormData> = {
  email: [validators.required('Email'), validators.email()],
  mobile: [validators.required('Phone number'), validators.phone()],
  password: [validators.required('Password'), validators.minLength(8)],
  confirmPassword: [
    validators.required('Please confirm your password'),
    validators.matchField('password', 'Passwords'),
  ],
};
