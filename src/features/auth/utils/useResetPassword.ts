import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import type { ResetPasswordFormData } from '../types/auth.types';
import { validateForm } from './validation';
import { resetPasswordValidationRules } from './resetPassword.config';

const initialFormData: ResetPasswordFormData = {
  password: '',
  confirmPassword: '',
};

export const useResetPassword = () => {
  const navigate = useNavigate();
  const [formData, setFormData] =
    useState<ResetPasswordFormData>(initialFormData);
  const [errors, setErrors] = useState<Partial<ResetPasswordFormData>>({});
  const [isLoading, setIsLoading] = useState(false);

  const validate = (): boolean => {
    const newErrors = validateForm(formData, resetPasswordValidationRules);
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field: keyof ResetPasswordFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setIsLoading(true);

    // TODO: Replace with API call
    setTimeout(() => {
      setIsLoading(false);
      navigate('/login');
    }, 2000);
  };

  return {
    formData,
    errors,
    isLoading,
    handleChange,
    handleSubmit,
  };
};
