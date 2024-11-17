import React from 'react';
import { Link } from 'react-router-dom';
import { Lock, Home } from 'lucide-react';

export default function Unauthorized() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center">
      <div className="text-center">
        <div className="inline-block p-4 bg-red-100 rounded-full">
          <Lock className="h-12 w-12 text-red-600" />
        </div>
        <h1 className="mt-4 text-4xl font-bold text-gray-900">Accès non autorisé</h1>
        <p className="mt-2 text-gray-500">
          Vous n'avez pas les permissions nécessaires pour accéder à cette page.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
        >
          <Home className="mr-2 h-5 w-5" />
          Retour à l'accueil
        </Link>
      </div>
    </div>
  );
}