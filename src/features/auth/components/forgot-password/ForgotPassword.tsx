import { Link } from 'react-router-dom';
import { Input } from '../../../../shared/components/Input/Input';
import { Button } from '../../../../shared/components/Button/Button';
import { useForgotPassword } from '../../utils/useForgotPassword';
import './ForgotPassword.css';

export const ForgotPassword = () => {
  const { formData, error, isLoading, handleChange, handleSubmit } =
    useForgotPassword();

  return (
    <div className="forgot-password-container">
      <div className="forgot-password-card">
        <h1 className="forgot-password-title">Forgot Password?</h1>
        <p className="forgot-password-subtitle">
          Enter your email address and we'll send you a link to reset your
          password
        </p>

        <form onSubmit={handleSubmit} className="forgot-password-form">
          <Input
            label="Email"
            type="email"
            placeholder="Enter your email address"
            value={formData.email}
            onChange={(e) => handleChange(e.target.value)}
            error={error}
          />

          <Button
            type="submit"
            variant="primary"
            fullWidth
            isLoading={isLoading}
          >
            Send Reset Code
          </Button>
        </form>

        <p className="forgot-password-footer">
          Remember your password?{' '}
          <Link to="/login" className="forgot-password-link">
            Login
          </Link>
        </p>
      </div>

      <p className="copyright">© 2025 BoatCruise. All rights reserved.</p>
    </div>
  );
};
