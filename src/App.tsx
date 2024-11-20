import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AdminLayout from './components/Layout/AdminLayout';
import UserLayout from './components/Layout/UserLayout';
import NotFound from './views/NotFound';
import Unauthorized from './views/Unauthorized';
import LoginForm from './components/Auth/LoginForm';
import RegisterForm from './components/Auth/RegisterForm';
import VerifyEmailPage from './pages/VerifyEmailPage';
import Home from './pages/Home';
import TournamentsPage from './pages/admin/TournamentsPage';
import CreateTournamentPage from './pages/admin/CreateTournamentPage';
import MatchesPage from './pages/admin/MatchesPage';
import CreateMatchPage from './pages/admin/CreateMatchPage';
import BetsPage from './pages/admin/BetsPage';
import UserDashboard from './pages/user/UserDashboard';
import UserBets from './pages/user/UserBets';
import UserTournaments from './pages/user/UserTournaments';
import UserMatches from './pages/user/UserMatches';
import { useAuthStore } from './store/authStore';

function AuthListener() {
  const navigate = useNavigate();
  const { logout } = useAuthStore();

  useEffect(() => {
    const handleUnauthorized = () => {
      logout();
      navigate('/login');
    };

    window.addEventListener('unauthorized', handleUnauthorized);
    return () => window.removeEventListener('unauthorized', handleUnauthorized);
  }, [navigate, logout]);

  return null;
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, isInitialized } = useAuthStore();
  const location = useLocation();

  if (!isInitialized) {
    return <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
    </div>;
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}

export default function App() {
  const { initAuth, isInitialized, user } = useAuthStore();

  useEffect(() => {
    initAuth();
  }, [initAuth]);

  if (!isInitialized) {
    return <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
    </div>;
  }

  return (
    <BrowserRouter>
      <AuthListener />
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />

      <Routes>
        {/* Routes publiques */}
        <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Home />} />
        <Route
          path="/login"
          element={
            !isInitialized ? (
              <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
              </div>
            ) : user ? (
              user.isAdmin ? ( <Navigate to="/admin" />) : ( <Navigate to="/dashboard" />)
             
            ) : (
              <LoginForm />
            )
          }
        />        <Route path="/register" element={user ? <Navigate to="/dashboard" /> : <RegisterForm />} />
        <Route path="/verifyEmail" element={<VerifyEmailPage />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* Routes utilisateur */}
        <Route path="/dashboard" element={<ProtectedRoute><UserLayout /></ProtectedRoute>}>
          <Route index element={<UserDashboard />} />
          <Route path="tournaments" element={<UserTournaments />} />
          <Route path="matches" element={<UserMatches />} />
          <Route path="bets" element={<UserBets />} />
        </Route>

        {/* Routes admin */}
        <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
          <Route index element={<Navigate to="/admin/tournaments" replace />} />
          <Route path="tournaments" element={<TournamentsPage />} />
          <Route path="tournaments/new" element={<CreateTournamentPage />} />
          <Route path="matches" element={<MatchesPage />} />
          <Route path="matches/new" element={<CreateMatchPage />} />
          <Route path="bets" element={<BetsPage />} />
        </Route>

        {/* Route 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}