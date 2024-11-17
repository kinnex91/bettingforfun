import React, { useState } from 'react';
import { Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { Menu, LogOut, Shield } from 'lucide-react';
import UserSidebar from './UserSidebar';

export default function UserLayout() {
  const { user, logout } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  // Redirection si non connecté
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const handleSwitchToAdmin = () => {
    if (user.role > 0   ) {
      navigate('/admin/tournaments');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-lg fixed w-full z-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between h-16">
            <div className="flex">
              <button 
                className="p-2"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                <Menu className="h-6 w-6" />
              </button>
              <div className="flex-shrink-0 flex items-center">
                <h1 className="text-xl font-bold">Pronostics</h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {user.role ==1  && (
                <button
                  onClick={handleSwitchToAdmin}
                  className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-indigo-600 hover:bg-indigo-50"
                >
                  <Shield className="h-5 w-5 mr-2" />
                  Vue Admin
                </button>
              )}
              <span className="text-sm text-gray-600">
                {user.email}
              </span>
              <button
                onClick={logout}
                className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-red-600 hover:bg-red-50"
              >
                <LogOut className="h-5 w-5 mr-2" />
                Déconnexion
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      <div className="flex">
        {sidebarOpen && <UserSidebar />}
        
        <main className={`flex-1 pt-16 ${sidebarOpen ? 'ml-64' : ''} transition-all duration-300`}>
          <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}