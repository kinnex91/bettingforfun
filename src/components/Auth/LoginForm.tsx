import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { LogIn } from 'lucide-react';
import { authService } from '../../services/auth';
import { GoogleLogin } from '@react-oauth/google';
import { toast } from 'react-toastify';
import Translate from '../../Translate';
import ReCAPTCHA from 'react-google-recaptcha';

export default function LoginForm() {
  const GOOGLE_CLIENT_CAPTCHA_SITEKEY =
    import.meta.env.VITE_GOOGLE_CLIENT_CATCHA_SITEKEY || '';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [captchaError, setCaptchaError] = useState<string | null>(null);
  const [resetLoading, setResetLoading] = useState(false);
  const navigate = useNavigate();
  const { setUser, setToken } = useAuthStore();

  const handleCaptchaChange = (token: string | null) => {
    setCaptchaToken(token);
    setCaptchaError(null); // Clear error when CAPTCHA is valid
  };

  const handleForgotPassword = async () => {
    if (!captchaToken) {
      setCaptchaError('Please complete the CAPTCHA verification.');
      return;
    }

    setResetLoading(true);
    setCaptchaError(null);

    try {
      await authService.sendVerifyPasswordAndValidateCapatcha(email, captchaToken); // Call your backend route
      toast.success('Password reset email instruction sent successfully.');
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Failed to send reset password email.'
      );
    } finally {
      setResetLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const result = await authService.login(email, password);

      if (result.jwt && result.user) {
        setToken(result.jwt);
        setUser(result.user);

        if (result.user.isAdmin) {
          navigate('/dashboard/events');
        } else {
          navigate('/dashboard/events');
        }
      } else {
        throw new Error('Invalid server response');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login error');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse: any) => {
    try {
      const result = await authService.loginWithGoogle(credentialResponse.credential);

      if (result.jwt && result.user) {
        setToken(result.jwt);
        setUser(result.user);

        if (result.user.isAdmin) {
          navigate('/dashboard/events');
        } else {
          navigate('/dashboard/events');
        }
      }
    } catch (error) {
      toast.error('Google login failed');
      console.error('Google login error:', error);
    }
  };

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gray-100 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-lg shadow">
          <div>
            <Translate />
            <div className="mx-auto h-12 w-12 flex items-center justify-center rounded-full bg-indigo-100">
              <a href="/">
                <LogIn className="h-6 w-6 text-indigo-600" />
              </a>
            </div>
            <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
              Login
            </h2>
          </div>

          {error && (
            <div className="rounded-md bg-red-50 p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg
                    className="h-5 w-5 text-red-400"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              </div>
            </div>
          )}

          <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
            <div className="rounded-md shadow-sm -space-y-px">
              <div>
                <input
                  type="email"
                  required
                  className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                />
              </div>
              <div>
                <input
                  type="password"
                  required
                  className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
              >
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </div>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Or continue with :</span>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex justify-center">
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={() => {
                    toast.error('Google login failed');
                  }}
                  useOneTap
                />
              </div>
            </div>
          </div>


          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">If you forgot your password :</span>
              </div>
            </div>

            {/* CAPTCHA */}
            <div className="mt-4">
              <ReCAPTCHA
                sitekey={GOOGLE_CLIENT_CAPTCHA_SITEKEY}
                onChange={handleCaptchaChange}
              />
            </div>
            {captchaError && (
              <div className="text-sm text-red-600 mt-2">{captchaError}</div>
            )}

            {/* Forgot Password Link */}
            <div className="mt-4 text-center">
              <button
                onClick={handleForgotPassword}
                disabled={resetLoading || !captchaToken}
                className="text-sm text-indigo-600 hover:text-indigo-500 disabled:opacity-50"
              >
                {resetLoading ? 'Sending...' : 'Forgot Password?'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
