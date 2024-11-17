import React, { useState, useEffect } from 'react';
import { Match, Bet } from '../../types/models';
import { betApi } from '../../services/api';
import { useAuthStore } from '../../store/authStore';

interface Props {
  match: Match;
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  existingBet?: Bet | null;
}

export default function PlaceBetDialog({ match, open, onClose, onSuccess, existingBet }: Props) {
  const { user } = useAuthStore();
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState({ teamA: 0, teamB: 0 });

  useEffect(() => {
    if (existingBet) {
      setPrediction(existingBet.prediction);
    }
  }, [existingBet]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    try {
      if (existingBet) {
        await betApi.update(existingBet.id, {
          prediction,
          status: 'PENDING',
        });
      } else {
        await betApi.create({
          userId: user.id,
          matchId: match.id,
          prediction,
          status: 'PENDING',
          createdAt: new Date().toISOString(),
        });
      }
      onSuccess?.();
      onClose();
    } catch (error) {
      console.error('Error placing bet:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">
          {existingBet ? 'Modifier le pari' : 'Placer un pari'}
        </h2>
        <div className="mb-4">
          <p className="text-gray-600">
            {match.teamA} vs {match.teamB}
          </p>
          <p className="text-sm text-gray-500">
            {new Date(match.dateMatch).toLocaleString()}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                {match.teamA}
              </label>
              <input
                type="number"
                min="0"
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                value={prediction.teamA}
                onChange={(e) => setPrediction({ ...prediction, teamA: parseInt(e.target.value) || 0 })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                {match.teamB}
              </label>
              <input
                type="number"
                min="0"
                required
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                value={prediction.teamB}
                onChange={(e) => setPrediction({ ...prediction, teamB: parseInt(e.target.value) || 0 })}
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-md disabled:opacity-50"
            >
              {loading ? 'Validation...' : existingBet ? 'Modifier' : 'Valider le pari'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}