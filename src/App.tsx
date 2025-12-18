import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SignupPage } from './features/auth/pages/SignupPage';
import { AuthProvider } from './shared/context/AuthProvider';
import { LoginPage } from './features/auth/pages/LoginPage';
import { VerificationPage } from './features/auth/pages/VerificationPage';
import { ForgotPasswordPage } from './features/auth/pages/ForgotPasswordPage';
import { ResetPasswordPage } from './features/auth/pages/ResetPasswordPage';
import { HomePage } from './features/home/pages/HomePage';
import { FeaturedYachtsPage } from './features/yachts/pages/FeaturedYachtsPage';
import { YachtDetailsPage } from './features/yachts/pages/YachtDetailsPage';
import { ScrollToTop } from './shared/components/ScrollToTop/ScrollToTop';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/yachts" element={<FeaturedYachtsPage />} />
          <Route path="/yachts/:id" element={<YachtDetailsPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/verification" element={<VerificationPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
