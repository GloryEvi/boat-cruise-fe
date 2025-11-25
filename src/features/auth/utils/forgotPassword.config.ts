import type { ForgotPasswordFormData } from '../types/auth.types';
import { validators, type ValidationRules } from './validation';

export const forgotPasswordValidationRules: ValidationRules<ForgotPasswordFormData> =
  {
    email: [validators.required('Email'), validators.email()],
  };
