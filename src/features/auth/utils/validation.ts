export type ValidationRule<T = string> = {
  validate: (value: T, formData?: Record<string, unknown>) => boolean;
  message: string;
};

export type ValidationRules<T> = {
  [K in keyof T]?: ValidationRule<T[K]>[];
};

export const validators = {
  required: (fieldName: string): ValidationRule => ({
    validate: (value: string) => !!value,
    message: `${fieldName} is required`,
  }),

  email: (): ValidationRule => ({
    validate: (value: string) => /\S+@\S+\.\S+/.test(value),
    message: 'Invalid email address',
  }),

  phone: (): ValidationRule => ({
    validate: (value: string) => /^\d{10}$/.test(value),
    message: 'Invalid phone number',
  }),

  minLength: (length: number): ValidationRule => ({
    validate: (value: string) => value.length >= length,
    message: `Must be at least ${length} characters`,
  }),

  matchField: (fieldName: string, fieldLabel: string): ValidationRule => ({
    validate: (value: string, formData?: Record<string, unknown>) =>
      formData ? value === formData[fieldName] : false,
    message: `${fieldLabel} do not match`,
  }),
};

export const validateField = <T, K extends keyof T>(
  value: T[K],
  rules: ValidationRule<T[K]>[],
  formData?: T
): string | undefined => {
  for (const rule of rules) {
    if (
      !rule.validate(value, formData as Record<string, unknown> | undefined)
    ) {
      return rule.message;
    }
  }
  return undefined;
};

export const validateForm = <T extends Record<string, unknown>>(
  formData: T,
  validationRules: ValidationRules<T>
): Partial<Record<keyof T, string>> => {
  const errors: Partial<Record<keyof T, string>> = {};

  for (const field in validationRules) {
    const rules = validationRules[field];
    if (rules) {
      const error = validateField(formData[field], rules, formData);
      if (error) {
        errors[field] = error;
      }
    }
  }

  return errors;
};
