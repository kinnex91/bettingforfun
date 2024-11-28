import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import UserDataGrid from '../../components/DataGrid/UserDataGrid';
import { useDataGrid } from '../../hooks/useDataGrid';
import { userApi } from '../../services/api';
import { User } from '../../types/models';
import { RefreshCw } from 'lucide-react';
import { toast } from 'react-toastify';

export default function UsersPage() {
  const navigate = useNavigate();
  const { data, loading, load, error } = useDataGrid<User>({
    fetchData: async () => {
      const response = await userApi.getAll();
      return response.data;
    },
  });

  useEffect(() => {
    load();
  }, []);

  const handleEditCommit = async (updatedUser: User) => {
    try {
      await userApi.update(updatedUser.id, updatedUser);
      toast.success('Utilisateur mis à jour avec succès');
      load(); // Reload the data after update
    } catch (error) {
      toast.error("Erreur lors de la mise à jour de l'utilisateur");
      console.error('Error updating user:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-gray-900">Gestion des Utilisateurs</h1>
        <button
          onClick={() => load()}
          disabled={loading}
          className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
        >
          <RefreshCw className={`h-5 w-5 mr-2 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="rounded-md bg-red-50 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">Erreur lors du chargement des utilisateurs</h3>
              <div className="mt-2 text-sm text-red-700">
                <p>{error.message}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div
        style={{
          height: 600,
          width: '100%',
          overflowX: 'auto', // Enable horizontal scrolling
        }}
      >
        <UserDataGrid
          users={data}
          loading={loading}
          onEditCommit={handleEditCommit}
        
        />
      </div>
    </div>
  );
}
