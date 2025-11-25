import { useState } from 'react';
import type { FormEvent } from 'react';
import type { LoginFormData } from '../types/auth.types';
import { validateForm } from './validation';
import { loginValidationRules } from './login.config';

const initialFormData: LoginFormData = {
  email: '',
  password: '',
};

export const useLoginForm = () => {
  const [formData, setFormData] = useState<LoginFormData>(initialFormData);
  const [errors, setErrors] = useState<Partial<LoginFormData>>({});
  const [isLoading, setIsLoading] = useState(false);

  const validate = (): boolean => {
    const newErrors = validateForm(formData, loginValidationRules);
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field: keyof LoginFormData, value: string) => {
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
      // Navigate to home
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
