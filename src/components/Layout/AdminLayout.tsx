import  { useState } from 'react';
import { Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { Menu, LogOut, Users, Ship, Shield } from 'lucide-react';
import Sidebar from './Sidebar';
import TranslateNoSelect from '../../TranslateNoSelect';

export default function AdminLayout() {
  const { user, logout } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  if (!user || !user.isAdmin) {
    return <Navigate to="/unauthorized" replace />;
  }

  if (location.pathname === '/admin') {
    return <Navigate to="/admin/users" replace />;
  }

  const handleSwitchToDashboard = () => {
    navigate('/modeexpertdashboard');
  };

  const handleSwitchToExpert = () => {
    if (user.isAdmin) {
      navigate('/dashboard');
    }
  };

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
  <TranslateNoSelect />
</div>
    
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-lg fixed w-full z-20">
        <div className="px-4">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <button 
                className="p-2 hover:bg-gray-100 rounded-md"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                <Menu className="h-6 w-6" />
              </button>
              <div className="flex-shrink-0 flex items-center ml-2">
              <Shield className="h-5 w-5 md:mr-2" />
                <h1 className="text-lg font-bold md:text-xl">Admin View</h1>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleSwitchToDashboard}
                className="inline-flex items-center px-2 py-1 md:px-3 md:py-2 border border-transparent text-sm font-medium rounded-md text-indigo-600 hover:bg-indigo-50"
              >
                <Ship className="h-5 w-5 md:mr-2" />
                <span className=" md:inline">Expert View</span>
              </button>
              <button
                  onClick={handleSwitchToExpert}
                  className="inline-flex items-center px-2 py-1 md:px-3 md:py-2 border border-transparent text-sm font-medium rounded-md text-indigo-600 hover:bg-indigo-50"
                >
                  <Users className="h-5 w-5 md:mr-2" />
                  <span className=" md:inline">User View</span>
                </button>
              <button
                onClick={logout}
                className="inline-flex items-center px-2 py-1 md:px-3 md:py-2 border border-transparent text-sm font-medium rounded-md text-red-700 hover:bg-red-70"
              >
                <LogOut className="h-5 w-5 md:mr-2" />
                <span className="hidden md:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-gray-600 bg-opacity-50 z-10 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className={`fixed inset-y-0 left-0 transform ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0 transition-transform duration-300 ease-in-out z-30 w-64 pt-16`}>
        <Sidebar />
      </div>

      <main className={`pt-16 transition-all duration-300 ${
        sidebarOpen ? 'lg:ml-64' : ''
      } lg:ml-64`}>
        <div className="max-w-7xl mx-auto p-4">
          <Outlet />
        </div>
      </main>
    </div>
    </> );
}