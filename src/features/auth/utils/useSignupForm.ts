import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import type { SignupFormData } from '../types/auth.types';
import { validateForm } from './validation.ts';
import { signupValidationRules } from './signup.config.ts';

const initialFormData: SignupFormData = {
  email: '',
  mobile: '',
  password: '',
  confirmPassword: '',
};

export const useSignupForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<SignupFormData>(initialFormData);
  const [errors, setErrors] = useState<Partial<SignupFormData>>({});
  const [isLoading, setIsLoading] = useState(false);

  const validate = (): boolean => {
    const newErrors = validateForm(formData, signupValidationRules);
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field: keyof SignupFormData, value: string) => {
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
      navigate('/verification', {
        state: { email: formData.email, type: 'signup' },
      });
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
