import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import type { ResetPasswordFormData } from '../types/auth.types';
import { validateForm } from './validation';
import { resetPasswordValidationRules } from './resetPassword.config';
import { authApi } from '../api/authApi';

const initialFormData: ResetPasswordFormData = {
  password: '',
  confirmPassword: '',
};

export const useResetPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] =
    useState<ResetPasswordFormData>(initialFormData);
  const [errors, setErrors] = useState<Partial<ResetPasswordFormData>>({});
  const [isLoading, setIsLoading] = useState(false);

  const { email, otp } = location.state || {};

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

    if (!email || !otp) {
      setErrors({ password: 'Missing verification data. Please try again.' });
      return;
    }

    setIsLoading(true);

    try {
      await authApi.resetPassword({
        email,
        otp,
        password: formData.password,
      });

      navigate('/login', {
        state: {
          message:
            'Password reset successful! Please login with your new password.',
        },
      });
    } catch (error: unknown) {
      const err = error as { response?: { data?: { message?: string } } };
      const errorMessage =
        err.response?.data?.message ||
        'Failed to reset password. Please try again.';
      setErrors({ password: errorMessage });
    } finally {
      setIsLoading(false);
    }
  };

  return {
    formData,
    errors,
    isLoading,
    handleChange,
    handleSubmit,
  };
};
