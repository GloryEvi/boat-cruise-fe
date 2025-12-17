export interface SignupFormData {
  email: string;
  mobile: string;
  password: string;
  confirmPassword: string;
  [key: string]: string;
}

export interface LoginFormData {
  email: string;
  password: string;
  [key: string]: string;
}

export interface User {
  id: string;
  email: string;
  mobile: string;
  createdAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface AuthError {
  message: string;
  field?: string;
}

export interface ResetPasswordFormData {
  password: string;
  confirmPassword: string;
  [key: string]: string;
}

export interface ForgotPasswordFormData {
  email: string;
  [key: string]: string;
}
