import { useState, useRef, useEffect } from 'react';
import type { FormEvent, KeyboardEvent, ClipboardEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  VERIFICATION_CONFIG,
  VERIFICATION_ERRORS,
  VERIFICATION_SUCCESS,
} from './verification.config';
import { isNumericInput, parseClipboardData } from './verification.ts';

type VerificationType = 'signup' | 'password-reset';

export const useVerification = (email: string, type: VerificationType) => {
  const navigate = useNavigate();
  const [code, setCode] = useState<string[]>(
    Array(VERIFICATION_CONFIG.CODE_LENGTH).fill('')
  );
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [timeLeft, setTimeLeft] = useState<number>(
    VERIFICATION_CONFIG.INITIAL_TIME
  );
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Timer countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const clearMessages = () => {
    setError('');
    setSuccessMessage('');
  };

  const handleChange = (index: number, value: string) => {
    if (!isNumericInput(value)) return;

    const newCode = [...code];
    newCode[index] = value.slice(-1);
    setCode(newCode);
    clearMessages();

    if (value && index < VERIFICATION_CONFIG.CODE_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text');
    const newCode = parseClipboardData(
      pastedData,
      VERIFICATION_CONFIG.CODE_LENGTH
    );

    if (newCode.length === 0) return;

    setCode(newCode);
    const nextIndex = Math.min(
      pastedData.length,
      VERIFICATION_CONFIG.CODE_LENGTH - 1
    );
    inputRefs.current[nextIndex]?.focus();
  };

  const resetCodeInputs = () => {
    setCode(Array(VERIFICATION_CONFIG.CODE_LENGTH).fill(''));
    inputRefs.current[0]?.focus();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const verificationCode = code.join('');

    if (verificationCode.length !== VERIFICATION_CONFIG.CODE_LENGTH) {
      setError(VERIFICATION_ERRORS.INCOMPLETE_CODE);
      return;
    }

    setIsLoading(true);

    // TODO: Replace with actual API call
    setTimeout(() => {
      setIsLoading(false);

      if (type === 'password-reset') {
        navigate('/reset-password');
      } else {
        navigate('/login');
      }
    }, VERIFICATION_CONFIG.API_DELAY);
  };

  const handleResendCode = async () => {
    setIsResending(true);
    clearMessages();

    // TODO: Replace with API call
    setTimeout(() => {
      console.log('Resending verification code to:', email);
      setIsResending(false);
      setSuccessMessage(VERIFICATION_SUCCESS.CODE_RESENT);
      setTimeLeft(VERIFICATION_CONFIG.INITIAL_TIME);
      resetCodeInputs();

      setTimeout(
        () => setSuccessMessage(''),
        VERIFICATION_CONFIG.SUCCESS_MESSAGE_DURATION
      );
    }, VERIFICATION_CONFIG.API_DELAY);
  };

  return {
    code,
    isLoading,
    isResending,
    error,
    successMessage,
    timeLeft,
    inputRefs,
    handleChange,
    handleKeyDown,
    handlePaste,
    handleSubmit,
    handleResendCode,
  };
};
