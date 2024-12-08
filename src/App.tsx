import  { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';



// Layouts
import AdminLayout from './components/Layout/AdminLayout';
import UserLayout from './components/Layout/UserLayout';

// Pages publiques
import NotFound from './views/NotFound';
import Unauthorized from './views/Unauthorized';

import LoginForm from './components/Auth/LoginForm';
import RegisterForm from './components/Auth/RegisterForm';
import ResetPasswordForm from './components/Auth/ResetPasswordForm';

import Home from './pages/Home';
import VerifyEmailPage from './pages/VerifyEmailPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsOfServicePage from './pages/TermsOfServicePage';

// Pages admin
import TournamentsPage from './pages/admin/TournamentsPage';
import CreateTournamentPage from './pages/admin/CreateTournamentPage';
import MatchesPage from './pages/admin/MatchesPage';
import CreateMatchPage from './pages/admin/CreateMatchPage';
import BetsPage from './pages/admin/BetsPage';
import UsersPage from './pages/admin/UsersPage';

// Pages utilisateur
import UserDashboard from './pages/user/UserDashboard';
import UserBets from './pages/user/UserBets';
import UserTournaments from './pages/user/UserTournaments';
import UserMatches from './pages/user/UserMatches';
import UserProfil from './pages/user/UserProfile';
import SportsPage from './pages/user/SportsPage'; // Import the component



// Composants d'authentification
import ProtectedRoute from './components/Auth/ProtectedRoute';
import { useAuthStore } from './store/authStore';
import EventsPage from './pages/user/EventsPage';
import ScoresPage from './pages/user/ScoresPage';

import PublicSportsPage from './pages/public/PublicSportsPage';
import PublicEventsPage from './pages/public/PublicEventsPage';
import PublicScoresPage from './pages/public/PublicScoresPage';
import PublicPrivacyPolicyPage from './pages/PublicPrivacyPolicyPage';
import PublicTermsOfServicePage from './pages/PublicTermsOfServicePage';
import ExpertLayout from './components/Layout/ExpertLayout';
import ExpertDashboard from './pages/expert/ExpertDashboard';
import Hero from './components/Hero';

export default function App() {
  const { initAuth } = useAuthStore();

  useEffect(() => {
    initAuth();
  }, [initAuth]);

  return (

      <div className="min-h-screen">
   
      
 


<BrowserRouter>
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
        <Route path="/" element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        } />
        
        <Route path="/protectedLoginRoute123" element={
          <ProtectedRoute>
            <LoginForm />
          </ProtectedRoute>
        } />
        
        <Route path="/register" element={
          <ProtectedRoute>
            <RegisterForm />
          </ProtectedRoute>
        } />

      <Route path="/verifyPasswordResetLink" element={
          <ProtectedRoute>
            <ResetPasswordForm />
          </ProtectedRoute>
        } />


        
        <Route path="/verifyEmail" element={<VerifyEmailPage />} />
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="/privacy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<TermsOfServicePage />} />

          <Route path="/public_sports" element={<PublicSportsPage />} />
          <Route path="/public_events" element={<PublicEventsPage />} />
          <Route path="/public_scores" element={<PublicScoresPage />} />

          <Route path="/public_privacy" element={<PublicPrivacyPolicyPage />} />
          <Route path="/public_terms" element={<PublicTermsOfServicePage />} />

        {/* Routes utilisateur */}
        <Route path="/modeexpertdashboard" element={
          <ProtectedRoute requireAuth>
            <UserLayout />
          </ProtectedRoute>
        }>
          <Route index element={<UserDashboard />} />
          <Route path="tournaments" element={<UserTournaments />} />
          <Route path="matches" element={<UserMatches />} />
          <Route path="bets" element={<UserBets />} />
          <Route path="myprofil" element={<UserProfil />} />

        </Route>

        {/* Routes utilisateur */}
        <Route path="/dashboard" element={
          <ProtectedRoute requireAuth>
            <ExpertLayout />  
          </ProtectedRoute>
        }>
          <Route index element={<ExpertDashboard />} />

          <Route path="sports" element={<SportsPage />} />
          <Route path="events" element={<EventsPage />} />
          <Route path="scores" element={<ScoresPage />} />
        </Route>

        {/* Routes admin */}
        <Route path="/admin" element={
          <ProtectedRoute requireAuth requireAdmin>
            <AdminLayout />
          </ProtectedRoute>
        }>
          <Route index element={<ExpertDashboard />} />
          <Route path="tournaments" element={<TournamentsPage />} />
          <Route path="tournaments/new" element={<CreateTournamentPage />} />
          <Route path="matches" element={<MatchesPage />} />
          <Route path="matches/new" element={<CreateMatchPage />} />
          <Route path="bets" element={<BetsPage />} />
          <Route path="users" element={<UsersPage />} />

        </Route>

        {/* Route 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  
    
    </div>
    );
}