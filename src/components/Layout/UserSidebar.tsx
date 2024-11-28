import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Target, Trophy, Calendar, LogOut, Rabbit, PowerCircle, Boxes, Camera } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

interface Props {
  onCloseSidebar?: () => void;
}

export default function UserSidebar({ onCloseSidebar }: Props) {
  const { logout } = useAuthStore();

  const links = [
    { to: '/dashboard', icon: Home, label: 'Dashboard' },
    { to: '/dashboard/tournaments', icon: Trophy, label: 'Tournaments' },
    { to: '/dashboard/matches', icon: Camera, label: 'Matches' },
    { to: '/dashboard/bets', icon: Target, label: 'My Predicst' },
    { to: '/dashboard/myprofil', icon: Rabbit, label: 'Profil' },
    { to: '/dashboard/sports', icon: Boxes, label: 'Sports' }, // New link
    { to: '/dashboard/events', icon: Calendar, label: 'Events' }, // New link
    { to: '/dashboard/scores', icon: Rabbit, label: 'Scores' },
  ];
  
  const handleLinkClick = () => {
    if (onCloseSidebar && window.innerWidth < 1024) {
      onCloseSidebar();
    }
  };

  return (
    <div className="h-full bg-white shadow-lg">
      <nav className="mt-5 px-2">
        <div className="space-y-1">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={handleLinkClick}
                className={({ isActive }) =>
                  `group flex items-center px-2 py-2 text-sm font-medium rounded-md ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-600'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`
                }
              >
                <Icon className="mr-3 h-5 w-5" />
                {link.label}
              </NavLink>
            );
          })}
        </div>
      </nav>
      <div className="absolute bottom-0 w-full p-4">
        <button
          onClick={logout}
          className="flex items-center px-2 py-2 text-sm font-medium text-red-600 hover:bg-red-50 w-full rounded-md"
        >
          <LogOut className="mr-3 h-5 w-5" />
          Logout
        </button>
      </div>
    </div>
  );
}