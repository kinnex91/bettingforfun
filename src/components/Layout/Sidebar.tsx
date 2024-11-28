import React, { Profiler } from 'react';
import { NavLink } from 'react-router-dom';
import { Trophy, Calendar, Target, LogOut, Users, Rabbit } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
//import DonateButton from './DonateButton'; // Import the Donate Button/

export default function Sidebar() {
  const { logout } = useAuthStore();

  const links = [
    { to: '/admin/tournaments', icon: Trophy, label: 'Tournaments' },
    { to: '/admin/matches', icon: Calendar, label: 'Matches' },
    { to: '/admin/bets', icon: Target, label: 'Predicts' },
    { to: '/admin/users', icon: Users, label: 'Users' },
    { to: '/admin/myprofil', icon: Rabbit, label: 'Profil' },

  ];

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