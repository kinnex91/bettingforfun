import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { Loader2 } from 'lucide-react';

interface Props {
  children: React.ReactNode;
  requireAuth?: boolean;
  requireAdmin?: boolean;
  redirectTo?: string;
}

export default function ProtectedRoute({ 
  children, 
  requireAuth = false,
  requireAdmin = false,
  redirectTo = '/protectedLoginRoute123'
}: Props) {
  const { user, isInitialized } = useAuthStore();
  const location = useLocation();

  // Afficher le loader pendant l'initialisation
  if (!isInitialized) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-12 w-12 text-indigo-600 animate-spin" />
      </div>
    );
  }

  // Redirection si authentification requise mais non connecté
  if (requireAuth && !user) {
    return <Navigate to={redirectTo} state={{ from: location }} replace />;
  }

  // Redirection si droits admin requis mais non admin
  if (requireAdmin && (!user || !user.isAdmin)) {
    return <Navigate to="/unauthorized" replace />;
  }

  // Redirection si déjà connecté (pour les pages login/register)
  if (!requireAuth && user) {
    return <Navigate to={user.isAdmin ? '/admin/users' : '/dashboard/events'} replace />;
  }

  return <>{children}</>;
}