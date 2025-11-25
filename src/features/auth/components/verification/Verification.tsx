import { useLocation } from 'react-router-dom';
import { Button } from '../../../../shared/components/Button/Button';
import { useVerification } from '../../utils/useVerification';
import { formatTime } from '../../utils/verification.ts';
import { VERIFICATION_MESSAGES } from '../../utils/verification.config';
import './Verification.css';

export const Verification = () => {
  const location = useLocation();
  const { email = 'your email', type = 'signup' } = location.state || {};

  const {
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
  } = useVerification(email, type);

  const message =
    VERIFICATION_MESSAGES[type as keyof typeof VERIFICATION_MESSAGES]?.(
      email
    ) || VERIFICATION_MESSAGES.signup(email);

  return (
    <div className="verification-container">
      <div className="verification-card">
        <h1 className="verification-title">Verification</h1>
        <p className="verification-text">{message}</p>

        <form onSubmit={handleSubmit} className="verification-form">
          <label className="verification-label">
            Input your verification code here
          </label>

          <div className="verification-inputs">
            {code.map((digit, index) => (
              <input
                key={index}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                className="verification-input"
                aria-label={`Digit ${index + 1}`}
              />
            ))}
          </div>

          {error && <p className="verification-error">{error}</p>}
          {successMessage && (
            <p className="verification-success">{successMessage}</p>
          )}

          <p className="verification-timer">
            Code expires in{' '}
            <span className="timer-highlight">{formatTime(timeLeft)}</span>
          </p>

          <div className="verification-resend">
            <span className="resend-text">Didn't receive code?</span>
            <button
              type="button"
              onClick={handleResendCode}
              disabled={isResending}
              className="resend-button"
            >
              {isResending ? 'Sending...' : 'Resend code'}
            </button>
          </div>

          <Button
            type="submit"
            variant="primary"
            fullWidth
            isLoading={isLoading}
          >
            Verify Code
          </Button>
        </form>
      </div>
    </div>
  );
};
