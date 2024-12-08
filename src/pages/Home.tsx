import { Link, useNavigate } from 'react-router-dom';
import { Trophy, Calendar, Users } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import Translate from '../Translate';
import { motion } from 'framer-motion';
import VideoPlayer from '../components/VideoPlayer';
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
            <div style={{ marginLeft: 10, marginTop: 10 }} >
            <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">

<rect width="32" height="32" rx="8" fill="black" />

<text x="50%" y="50%" text-anchor="middle" fill="red" font-size="24" font-family="Georgia, serif" font-weight="bold" dy=".35em">
  B
</text>
</svg>
            </div>
        

      


            {/** <svg
              xmlns="http://www.w3.org/2000/svg"
              width="100"
              height="60"
              viewBox="0 0 100 60"
              fill="none"
            >
         
              <rect x="5" y="10" width="90" height="40" rx="5" fill="#008CBA" />

       
              <rect x="15" y="15" width="70" height="30" rx="3" fill="#4CAF50" />

        
              <circle cx="50" cy="30" r="5" fill="none" stroke="white" stroke-width="2" />

        
              <line x1="15" y1="23" x2="15" y2="37" stroke="white" stroke-width="2" />
              <line x1="85" y1="23" x2="85" y2="37" stroke="white" stroke-width="2" />

          
              <path
                d="M15,15 Q15,15 20,20"
                stroke="white"
                stroke-width="2"
                fill="none"
              />
              <path
                d="M85,15 Q85,15 80,20"
                stroke="white"
                stroke-width="2"
                fill="none"
              />
              <path
                d="M15,45 Q15,45 20,40"
                stroke="white"
                stroke-width="2"
                fill="none"
              />
              <path
                d="M85,45 Q85,45 80,40"
                stroke="white"
                stroke-width="2"
                fill="none"
              />

            
              <rect x="2" y="8" width="96" height="4" rx="2" fill="#005f87" />
              <rect x="2" y="48" width="96" height="4" rx="2" fill="#005f87" />

      
              <circle cx="25" cy="20" r="1.5" fill="blue" />
              <circle cx="25" cy="30" r="1.5" fill="blue" />
              <circle cx="25" cy="40" r="1.5" fill="blue" />
              <circle cx="35" cy="25" r="1.5" fill="blue" />
              <circle cx="35" cy="35" r="1.5" fill="blue" />

         
              <circle cx="75" cy="20" r="1.5" fill="red" />
              <circle cx="75" cy="30" r="1.5" fill="red" />
              <circle cx="75" cy="40" r="1.5" fill="red" />
              <circle cx="65" cy="25" r="1.5" fill="red" />
              <circle cx="65" cy="35" r="1.5" fill="red" />
            </svg>
            */}

          </div>
          <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl lg:text-6xl">
              BetForFun
            </h1>
            <div>
              <p className="mt-6 max-w-3xl text-xl text-indigo-100">
                Join competitions, create your contests, predict, win virtual points!
              </p>
              <p className="mt-6 max-w-3xl text-xl text-indigo-100">
                This service is a Free To Play. No money are payed or earned!
              </p>
            </div>

            {!user && (
              <div className="mt-10 space-x-4">
                <Link
                  to="/protectedLoginRoute123"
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
         
               <VideoPlayer />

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
                          Predict on matches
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
            <button
              onClick={() => navigate('/public_events')}
              className="text-sm text-gray-600 hover:text-indigo-600"
            >
              Demo Free here
            </button>
            <button
          onClick={() => (window.location.href = 'https://whatsapp.com/channel/0029VatZLeTElago5LSUCA12')}
          className="text-sm text-gray-600 hover:text-indigo-600"
        >
          WhastApp
        </button>
            
          </div>
        </div>
      </div>
    </>
  );
}