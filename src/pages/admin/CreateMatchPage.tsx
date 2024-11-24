import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { matchApi, tournamentApi } from '../../services/api';
import { ArrowLeft, Save, Calendar } from 'lucide-react';
import { Tournament } from '../../types/models';

export default function CreateMatchPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [formData, setFormData] = useState({
    teamA: '',
    teamB: '',
    finalScoreA: null as number | null,
    finalScoreB: null as number | null,
    quoteTeamA: '2.0',
    quoteTeamB: '3.33',
    quoteDraw: '5',
    dateMatch: '',
    tournamentId: '' as string | number,
  });

  useEffect(() => {
    const loadTournaments = async () => {
      try {
        const response = await tournamentApi.getAll();
        setTournaments(response.data);
      } catch (err) {
        console.error('Error loading tournaments:', err);
      }
    };
    loadTournaments();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      await matchApi.create({
        ...formData,
        tournamentId: Number(formData.tournamentId),
      });
      navigate('/admin/matches');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Une erreur est survenue lors de la création du match';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold text-gray-900">Créer un nouveau match</h1>
        <button
          onClick={() => navigate('/admin/matches')}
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
              <label htmlFor="tournamentId" className="block text-sm font-medium text-gray-700">
                Tournoi *
              </label>
              <select
                id="tournamentId"
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                value={formData.tournamentId}
                onChange={(e) => setFormData({ ...formData, tournamentId: e.target.value })}
              >
                <option value="">Sélectionnez un tournoi</option>
                {tournaments.map((tournament) => (
                  <option key={tournament.id} value={tournament.id}>
                    {tournament.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="teamA" className="block text-sm font-medium text-gray-700">
                Équipe A *
              </label>
              <input
                type="text"
                id="teamA"
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                value={formData.teamA}
                onChange={(e) => setFormData({ ...formData, teamA: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="teamB" className="block text-sm font-medium text-gray-700">
                Équipe B *
              </label>
              <input
                type="text"
                id="teamB"
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                value={formData.teamB}
                onChange={(e) => setFormData({ ...formData, teamB: e.target.value })}
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="dateMatch" className="block text-sm font-medium text-gray-700">
                Date et heure du match *
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <input
                  type="datetime-local"
                  id="dateMatch"
                  required
                  className="block w-full rounded-md border-gray-300 pl-10 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  value={formData.dateMatch}
                  onChange={(e) => setFormData({ ...formData, dateMatch: e.target.value })}
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Calendar className="h-5 w-5 text-gray-400" />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="quoteTeamA" className="block text-sm font-medium text-gray-700">
                Odds Team A *
              </label>
              <input
                type="number"
                id="quoteTeamA"
                required
                step="0.01"
                min="1"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                value={formData.quoteTeamA}
                onChange={(e) => setFormData({ ...formData, quoteTeamA:e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="quoteDraw" className="block text-sm font-medium text-gray-700">
              Odds Draw
              </label>
              <input
                type="number"
                id="quoteDraw"
                required
                step="0.01"
                min="1"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                value={formData.quoteDraw}
                onChange={(e) => setFormData({ ...formData, quoteDraw:e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="quoteTeamB" className="block text-sm font-medium text-gray-700">
              Odds Team B *
              </label>
              <input
                type="number"
                id="quoteTeamB"
                required
                step="0.01"
                min="1"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                value={formData.quoteTeamB}
                onChange={(e) => setFormData({ ...formData, quoteTeamB: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="finalScoreA" className="block text-sm font-medium text-gray-700">
                Score Final Équipe A
              </label>
              <input
                type="number"
                id="finalScoreA"
                min="0"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                value={formData.finalScoreA || ''}
                onChange={(e) => setFormData({ ...formData, finalScoreA: e.target.value ? parseInt(e.target.value) : null })}
              />
            </div>

            <div>
              <label htmlFor="finalScoreB" className="block text-sm font-medium text-gray-700">
                Score Final Équipe B
              </label>
              <input
                type="number"
                id="finalScoreB"
                min="0"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                value={formData.finalScoreB || ''}
                onChange={(e) => setFormData({ ...formData, finalScoreB: e.target.value ? parseInt(e.target.value) : null })}
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              <Save className="h-5 w-5 mr-2" />
              {loading ? 'Création...' : 'Créer le match'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}