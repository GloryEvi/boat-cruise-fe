import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import type { ForgotPasswordFormData } from '../types/auth.types';
import { validateForm } from './validation';
import { forgotPasswordValidationRules } from './forgotPassword.config';

const initialFormData: ForgotPasswordFormData = {
  email: '',
};

export const useForgotPassword = () => {
  const navigate = useNavigate();
  const [formData, setFormData] =
    useState<ForgotPasswordFormData>(initialFormData);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const validate = (): boolean => {
    const errors = validateForm(formData, forgotPasswordValidationRules);
    const emailError = errors.email || '';
    setError(emailError);
    return !emailError;
  };

  const handleChange = (value: string) => {
    setFormData({ email: value });
    if (error) setError('');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setIsLoading(true);

    // TODO: Replace with API call
    setTimeout(() => {
      setIsLoading(false);
      navigate('/verification', {
        state: { email: formData.email, type: 'password-reset' },
      });
    }, 2000);
  };

  return {
    formData,
    error,
    isLoading,
    handleChange,
    handleSubmit,
  };
};
