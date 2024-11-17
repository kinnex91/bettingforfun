import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { tournamentApi } from '../../services/api';
import { Tournament } from '../../types/models';
import { ArrowLeft, Save } from 'lucide-react';

export default function CreateTournamentPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Tournament>>({
    name: '',
    tournamentCategory: '',
    sportCategory: '',
    tournamentDescription: '',
    startDate: '',
    endDate: '',
    status: 'UPCOMING'
  });

  const validateForm = () => {
    if (!formData.name?.trim()) {
      setError('Le nom du tournoi est requis');
      return false;
    }
    if (formData.startDate && formData.endDate) {
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      if (start > end) {
        setError('La date de début doit être antérieure à la date de fin');
        return false;
      }
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!validateForm()) return;

    setLoading(true);
    try {
      const tournamentData = {
        ...formData,
        startDate: formData.startDate || null,
        endDate: formData.endDate || null,
        tournamentCategory: formData.tournamentCategory || null,
        sportCategory: formData.sportCategory || null,
        tournamentDescription: formData.tournamentDescription || null,
      };

      const response = await tournamentApi.create(tournamentData);

      if (response?.data) {
        navigate('/admin/tournaments');
      } else {
        throw new Error('La création du tournoi a échoué');
      }
    } catch (err) {
      const errorMessage = err instanceof Error 
        ? err.message 
        : 'Une erreur est survenue lors de la création du tournoi';
      
      setError(errorMessage);
      console.error('Error creating tournament:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-gray-900">Créer un nouveau tournoi</h1>
        <button
          onClick={() => navigate('/admin/tournaments')}
          className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
        >
          <ArrowLeft className="h-5 w-5 mr-2" />
          Retour
        </button>
      </div>

      <div className="bg-white shadow rounded-lg">
        {error && (
          <div className="p-4 bg-red-50 border-l-4 border-red-400">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6 p-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                Nom du tournoi *
              </label>
              <input
                type="text"
                id="name"
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="tournamentCategory" className="block text-sm font-medium text-gray-700">
                Catégorie du tournoi
              </label>
              <input
                type="text"
                id="tournamentCategory"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                value={formData.tournamentCategory || ''}
                onChange={(e) => setFormData({ ...formData, tournamentCategory: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="sportCategory" className="block text-sm font-medium text-gray-700">
                Catégorie de sport
              </label>
              <input
                type="text"
                id="sportCategory"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                value={formData.sportCategory || ''}
                onChange={(e) => setFormData({ ...formData, sportCategory: e.target.value })}
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="tournamentDescription" className="block text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea
                id="tournamentDescription"
                rows={3}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                value={formData.tournamentDescription || ''}
                onChange={(e) => setFormData({ ...formData, tournamentDescription: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="startDate" className="block text-sm font-medium text-gray-700">
                Date de début
              </label>
              <input
                type="date"
                id="startDate"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                value={formData.startDate || ''}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="endDate" className="block text-sm font-medium text-gray-700">
                Date de fin
              </label>
              <input
                type="date"
                id="endDate"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                value={formData.endDate || ''}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="status" className="block text-sm font-medium text-gray-700">
                Statut
              </label>
              <select
                id="status"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as Tournament['status'] })}
              >
                <option value="UPCOMING">À venir</option>
                <option value="ONGOING">En cours</option>
                <option value="FINISHED">Terminé</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
            >
              <Save className="h-5 w-5 mr-2" />
              {loading ? 'Création...' : 'Créer le tournoi'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}