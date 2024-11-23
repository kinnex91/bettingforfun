import { Link, useNavigate } from 'react-router-dom';
import { Trophy, Calendar, Users } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import Translate from '../Translate';
;

export default function Home() {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  return (
    <>
  
<div
  style={{
    position: 'absolute',
    top: '10px',
    right: '10px',
    zIndex: 1001 // Ensures it appears on top of other elements
  }}
>
  <Translate />
</div>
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
            Sports Betting
          </h1>
          <div>
          <p className="mt-6 max-w-3xl text-xl text-indigo-100">
            Join competitions, place your bets, and earn points!
          </p>
          <p className="mt-6 max-w-3xl text-xl text-indigo-100">
            This service is a Free To Play. No money are payed or earned!
          </p>
          </div>
       
          {!user && (
            <div className="mt-10 space-x-4">
              <Link
                to="/login"
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-indigo-600 bg-white hover:bg-indigo-50"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center px-6 py-3 border border-white text-base font-medium rounded-md text-white hover:bg-indigo-500"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Feature Section */}
      <div className="relative -mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {/* Tournament Card */}
            <div className="bg-white rounded-lg shadow-xl overflow-hidden">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <Trophy className="h-8 w-8 text-indigo-600" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Tournaments
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        Join different tournaments
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            {/* Matches Card */}
            <div className="bg-white rounded-lg shadow-xl overflow-hidden">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <Calendar className="h-8 w-8 text-indigo-600" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Matches
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        Bet on matches
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            {/* Leaderboard Card */}
            <div className="bg-white rounded-lg shadow-xl overflow-hidden">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <Users className="h-8 w-8 text-indigo-600" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Leaderboard
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        Compare your performance
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer with Privacy Policy Link */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-12">
        <div className="text-center space-x-4">
          <button
            onClick={() => navigate('/privacy')}
            className="text-sm text-gray-600 hover:text-indigo-600"
          >
            Privacy Policy
          </button>
          <button
            onClick={() => navigate('/terms')}
            className="text-sm text-gray-600 hover:text-indigo-600"
          >
            Terms of Service
          </button>
        </div>
      </div>
    </div>
    </>
  );
}