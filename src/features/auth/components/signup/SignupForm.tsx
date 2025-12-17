import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../../../../shared/components/Button/Button';
import { Input } from '../../../../shared/components/Input/Input';
import { PhoneInput } from '../../../../shared/components/PhoneInput/PhoneInput';
import { signupFields } from '../../utils/signup.config';
import { useSignupForm } from '../../utils/useSignupForm';
import './SignUpForm.css';

export const SignupForm = () => {
  const { formData, errors, isLoading, handleChange, handleSubmit } =
    useSignupForm();

  const navigate = useNavigate();

  const handleGuestContinue = () => {
    console.log('Continue as guest');
    navigate('/home');
  };

  const renderField = (field: (typeof signupFields)[number]) => {
    const commonProps = {
      label: field.label,
      placeholder: field.placeholder,
      value: formData[field.name],
      onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
        handleChange(field.name, e.target.value),
      error: errors[field.name],
    };

    if (field.component === 'phone') {
      return <PhoneInput key={field.name} {...commonProps} />;
    }

    return <Input key={field.name} type={field.type} {...commonProps} />;
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h1 className="signup-title">Create account</h1>

        <form onSubmit={handleSubmit} className="signup-form">
          {signupFields.map(renderField)}

          <Button
            type="submit"
            variant="primary"
            fullWidth
            isLoading={isLoading}
          >
            Create account
          </Button>

          <Button
            type="button"
            variant="secondary"
            fullWidth
            onClick={handleGuestContinue}
          >
            Continue as Guest
          </Button>
        </form>

        <p className="signup-footer">
          Already have an account?{' '}
          <Link to="/login" className="signup-link">
            Login
          </Link>
        </p>
      </div>

      <p className="copyright">© 2025 BoatCruise. All rights reserved.</p>
    </div>
  );
};
