import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AdminLayout from './components/Layout/AdminLayout';
import UserLayout from './components/Layout/UserLayout';
import NotFound from './views/NotFound';
import Unauthorized from './views/Unauthorized';
import LoginForm from './components/Auth/LoginForm';
import Home from './pages/Home';
import TournamentsPage from './pages/admin/TournamentsPage';
import CreateTournamentPage from './pages/admin/CreateTournamentPage';
import MatchesPage from './pages/admin/MatchesPage';
import CreateMatchPage from './pages/admin/CreateMatchPage';
import BetsPage from './pages/admin/BetsPage';
import UserDashboard from './pages/user/UserDashboard';
import UserBets from './pages/user/UserBets';
import UserTournaments from './pages/user/UserTournaments';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Routes publiques */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* Routes utilisateur */}
        <Route path="/dashboard" element={<UserLayout />}>
          <Route index element={<UserDashboard />} />
          <Route path="tournaments" element={<UserTournaments />} />
          <Route path="bets" element={<UserBets />} />
        </Route>

        {/* Routes admin */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<TournamentsPage />} />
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