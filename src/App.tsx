import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AdminLayout from './components/Layout/AdminLayout';
import UserLayout from './components/Layout/UserLayout';
import NotFound from './views/NotFound';
import Unauthorized from './views/Unauthorized';
import LoginForm from './components/Auth/LoginForm';
import RegisterForm from './components/Auth/RegisterForm';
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

export default function App() {
  const { user, initAuth } = useAuthStore();

  // Initialiser l'authentification au chargement de l'application
  useEffect(() => {
    initAuth();
  }, [initAuth]);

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
        <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <LoginForm />} />
        <Route path="/register" element={user ? <Navigate to="/dashboard" /> : <RegisterForm />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* Routes utilisateur */}
        <Route path="/dashboard" element={<UserLayout />}>
          <Route index element={<UserDashboard />} />
          <Route path="tournaments" element={<UserTournaments />} />
          <Route path="matches" element={<UserMatches />} />
          <Route path="bets" element={<UserBets />} />
        </Route>

        {/* Routes admin */}
        <Route path="/admin" element={<AdminLayout />}>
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