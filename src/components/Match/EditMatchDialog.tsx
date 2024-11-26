import React, { useState, useEffect } from 'react';
import { Match, Tournament } from '../../types/models';
import { X } from 'lucide-react';
import { tournamentApi } from '../../services/api';

interface Props {
  match: Match;
  open: boolean;
  onClose: () => void;
  onSave: (match: Match) => void;
}

export default function EditMatchDialog({ match, open, onClose, onSave }: Props) {
  const [formData, setFormData] = useState<Match>({
    id: match.id || 0,
    teamA: match.teamA || '',
    teamB: match.teamB || '',
    finalScoreA: match.finalScoreA ?? 0,
    finalScoreB: match.finalScoreB ?? 0,
    quoteTeamA: match.quoteTeamA ?? 2.0,
    quoteTeamB: match.quoteTeamB ?? 3.0,
    quoteDraw: match.quoteDraw ?? 5.0,
    dateMatch: match.dateMatch || '',
    tournamentId: match.tournamentId ?? undefined,
    tournament: match.tournament || { /* Default values for Tournament */ },
  });
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Load tournament data
    const loadTournaments = async () => {
      try {
        const response = await tournamentApi.getAll();
        setTournaments(response.data || []);
      } catch (error) {
        console.error('Error loading tournaments:', error);
      }
    };
    loadTournaments();
  }, []);

  useEffect(() => {
    // Update formData when match prop changes
    setFormData({ ...match });
  }, [match]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const formatDateTimeLocal = (date: string) => {
    return date ? new Date(date).toISOString().slice(0, 16) : '';
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Edit Match</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {/* Tournament Dropdown */}
            <div className="sm:col-span-2">
              <label htmlFor="tournamentId" className="block text-sm font-medium text-gray-700">
                Tournament
              </label>
              <select
                id="tournamentId"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                value={formData.tournamentId || ''}
                onChange={(e) => setFormData({ ...formData, tournamentId: Number(e.target.value) })}
              >
                <option value="">Select a tournament</option>
                {tournaments.map((tournament) => (
                  <option key={tournament.id} value={tournament.id}>
                    {tournament.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Team A */}
            <div>
              <label htmlFor="teamA" className="block text-sm font-medium text-gray-700">
                Team A *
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

            {/* Team B */}
            <div>
              <label htmlFor="teamB" className="block text-sm font-medium text-gray-700">
                Team B *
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

            {/* Match Date */}
            <div className="sm:col-span-2">
              <label htmlFor="dateMatch" className="block text-sm font-medium text-gray-700">
                Match Date and Time *
              </label>
              <input
                type="datetime-local"
                id="dateMatch"
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                value={formatDateTimeLocal(formData.dateMatch)}
                onChange={(e) => setFormData({ ...formData, dateMatch: e.target.value })}
              />
            </div>

            <div className="sm:col-span-2 flex flex-wrap gap-4">
              {/* Team A Odds */}
              <div className="flex-1">
                <label htmlFor="quoteTeamA" className="text-sm font-medium text-gray-700">
                  Team A Odds *
                </label>
                <input
                  type="number"
                  id="quoteTeamA"
                  required
                  step="0.01"
                  min="1"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  value={formData.quoteTeamA}
                  onChange={(e) => setFormData({ ...formData, quoteTeamA: parseFloat(e.target.value) })}
                />
              </div>

              {/* Draw Odds (not for Tennis) */}
              {match.tournament.sportCategory !== 'Tennis' && (
                <div className="flex-1">
                  <label htmlFor="quoteDraw" className="text-sm font-medium text-gray-700">
                    Draw Odds *
                  </label>
                  <input
                    type="number"
                    id="quoteDraw"
                    required
                    step="0.01"
                    min="1"
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                    value={formData.quoteDraw}
                    onChange={(e) => setFormData({ ...formData, quoteDraw: parseFloat(e.target.value) })}
                  />
                </div>
              )}

              {/* Team B Odds */}
              <div className="flex-1">
                <label htmlFor="quoteTeamB" className="text-sm font-medium text-gray-700">
                  Team B Odds *
                </label>
                <input
                  type="number"
                  id="quoteTeamB"
                  required
                  step="0.01"
                  min="1"
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                  value={formData.quoteTeamB}
                  onChange={(e) => setFormData({ ...formData, quoteTeamB: parseFloat(e.target.value) })}
                />
              </div>
            </div>

            {/* Team A Final Score */}
            <div>
              <label htmlFor="finalScoreA" className="block text-sm font-medium text-gray-700">
                Team A Final Score
              </label>
              <input
                type="number"
                id="finalScoreA"
                min="0"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                value={formData.finalScoreA !== null && formData.finalScoreA !== undefined ? formData.finalScoreA : ''}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    finalScoreA: e.target.value !== '' ? parseInt(e.target.value) : null,
                  })
                }
              />
            </div>

            {/* Team B Final Score */}
            <div>
              <label htmlFor="finalScoreB" className="block text-sm font-medium text-gray-700">
                Team B Final Score
              </label>
              <input
                type="number"
                id="finalScoreB"
                min="0"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                value={formData.finalScoreB !== null && formData.finalScoreB !== undefined ? formData.finalScoreB : ''}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    finalScoreB: e.target.value !== '' ? parseInt(e.target.value) : null,
                  })
                }
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-md"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
