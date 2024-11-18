import React from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Calendar, Users } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

export default function Home() {
  const { user } = useAuthStore();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative bg-indigo-600 pb-32">
        <div className="absolute inset-0">
          <img
            className="h-full w-full object-cover opacity-25"
            src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80"
            alt="Football stadium"
          />
        </div>
        <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl lg:text-6xl">
            Pronostics Sportifs
          </h1>
          <p className="mt-6 max-w-3xl text-xl text-indigo-100">
            Participez aux compétitions, faites vos pronostics et gagnez des points !
          </p>
          {!user && (
            <div className="mt-10 space-x-4">
              <Link
                to="/login"
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-indigo-600 bg-white hover:bg-indigo-50"
              >
                Se connecter
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center px-6 py-3 border border-white text-base font-medium rounded-md text-white hover:bg-indigo-500"
              >
                S'inscrire
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Feature Section */}
      <div className="relative -mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Tournament Card */}
            <div className="bg-white rounded-lg shadow-xl overflow-hidden">
              <div className="p-6">
                <div className="flex items-center">
                  <Trophy className="h-8 w-8 text-indigo-600" />
                  <h3 className="ml-3 text-xl font-medium text-gray-900">Tournois</h3>
                </div>
                <p className="mt-4 text-base text-gray-500">
                  Participez à différents tournois et compétitions tout au long de l'année.
                </p>
              </div>
            </div>

            {/* Matches Card */}
            <div className="bg-white rounded-lg shadow-xl overflow-hidden">
              <div className="p-6">
                <div className="flex items-center">
                  <Calendar className="h-8 w-8 text-indigo-600" />
                  <h3 className="ml-3 text-xl font-medium text-gray-900">Matchs</h3>
                </div>
                <p className="mt-4 text-base text-gray-500">
                  Pronostiquez sur les matchs à venir et suivez vos résultats en direct.
                </p>
              </div>
            </div>

            {/* Leaderboard Card */}
            <div className="bg-white rounded-lg shadow-xl overflow-hidden">
              <div className="p-6">
                <div className="flex items-center">
                  <Users className="h-8 w-8 text-indigo-600" />
                  <h3 className="ml-3 text-xl font-medium text-gray-900">Classement</h3>
                </div>
                <p className="mt-4 text-base text-gray-500">
                  Comparez vos performances avec les autres joueurs et grimpez au classement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}