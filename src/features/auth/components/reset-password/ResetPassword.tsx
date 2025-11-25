import { Input } from '../../../../shared/components/Input/Input';
import { Button } from '../../../../shared/components/Button/Button';
import { useResetPassword } from '../../utils/useResetPassword';
import { resetPasswordFields } from '../../utils/resetPassword.config';
import './ResetPassword.css';

export const ResetPassword = () => {
  const { formData, errors, isLoading, handleChange, handleSubmit } =
    useResetPassword();

  return (
    <div className="reset-password-container">
      <div className="reset-password-card">
        <h1 className="reset-password-title">Create New Password</h1>
        <p className="reset-password-subtitle">
          Avoid using weak or old passwords
        </p>

        <form onSubmit={handleSubmit} className="reset-password-form">
          {resetPasswordFields.map((field) => (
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

          <Button
            type="submit"
            variant="primary"
            fullWidth
            isLoading={isLoading}
          >
            Reset Password
          </Button>
        </form>
      </div>

      <p className="copyright">© 2025 BoatCruise. All rights reserved.</p>
    </div>
  );
};
