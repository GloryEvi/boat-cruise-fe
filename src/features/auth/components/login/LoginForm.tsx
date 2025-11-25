import { Link } from 'react-router-dom';
import { Input } from '../../../../shared/components/Input/Input';
import { Button } from '../../../../shared/components/Button/Button';
import { useLoginForm } from '../../utils/useLoginForm';
import { loginFields } from '../../utils/login.config';
import './LoginForm.css';

export const LoginForm = () => {
  const { formData, errors, isLoading, handleChange, handleSubmit } =
    useLoginForm();

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">Login</h1>

        <form onSubmit={handleSubmit} className="login-form">
          {loginFields.map((field) => (
            <Input
              key={field.name}
              label={field.label}
              type={field.type}
              placeholder={field.placeholder}
              value={formData[field.name]}
              onChange={(e) => handleChange(field.name, e.target.value)}
              error={errors[field.name]}
            />
          ))}

          <Link to="/forgot-password" className="login-forgot-link">
            Forgot password?
          </Link>

          <Button
            type="submit"
            variant="primary"
            fullWidth
            isLoading={isLoading}
          >
            Login
          </Button>
        </form>

        <p className="login-footer">
          Don't have an account?{' '}
          <Link to="/signup" className="login-link">
            Sign up
          </Link>
        </p>
      </div>

      <p className="copyright">© 2025 BoatCruise. All rights reserved.</p>
    </div>
  );
};
