export const VERIFICATION_CONFIG = {
  CODE_LENGTH: 6,
  INITIAL_TIME: 299, // 4:59 in seconds
  SUCCESS_MESSAGE_DURATION: 3000,
  API_DELAY: 2000, // Mock API delay
} as const;

export const VERIFICATION_MESSAGES = {
  'password-reset': (email: string) =>
    `We have sent a verification code to ${email}. Please enter the code below to reset your password.`,
  signup: (email: string) =>
    `Thank you for signing up on BoatCruise. Please check your email ${email}, we have sent you a verification code to complete your account`,
} as const;

export const VERIFICATION_ERRORS = {
  INCOMPLETE_CODE: 'Please enter the complete verification code',
  INVALID_FORMAT: 'Please enter numbers only',
} as const;

export const VERIFICATION_SUCCESS = {
  CODE_RESENT: 'Verification code sent successfully!',
} as const;
