import React, { useState } from 'react';
import { Match, Bet, CreateBetRequest, UpdateBetRequest } from '../../types/models';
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
  const [error, setError] = useState<string | null>(null);
  const [prediction, setPrediction] = useState({
    predictedScoreA: existingBet?.predictedScoreA || 0,
    predictedScoreB: existingBet?.predictedScoreB || 0
  });

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    setError(null);

    try {
      if (existingBet) {
        // Pour une modification, on envoie l'ID du pari et les scores prédits
        const updateData: UpdateBetRequest = {
          id: existingBet.id,
          predictedScoreA: prediction.predictedScoreA,
          predictedScoreB: prediction.predictedScoreB
        };
        await betApi.update(existingBet.id, updateData);
      } else {
        // Pour une création, on structure les données selon le format attendu par le backend
        const createData: CreateBetRequest = {
          predictedScoreA: prediction.predictedScoreA,
          predictedScoreB: prediction.predictedScoreB,
          user: {
            id: user.id
          },
          match: {
            id: match.id
          }
        };
        await betApi.create(createData);
      }
      
      onSuccess?.();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <h2 className="text-xl font-semibold mb-4">
          {existingBet ? 'Modifier le pari' : 'Placer un pari'}
        </h2>

        <div className="mb-6">
          <div className="text-lg font-medium text-gray-900 mb-2">
            {match.teamA} vs {match.teamB}
          </div>
          <div className="text-sm text-gray-500 mb-2">
            {new Date(match.dateMatch).toLocaleString()}
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
            <div>
              Cote {match.teamA}: {match.quoteTeamA.toFixed(2)}
            </div>
            <div>
              Cote {match.teamB}: {match.quoteTeamB.toFixed(2)}
            </div>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border-l-4 border-red-400 text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Score {match.teamA}
              </label>
              <input
                type="number"
                min="0"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                value={prediction.predictedScoreA}
                onChange={(e) => setPrediction({ ...prediction, predictedScoreA: parseInt(e.target.value) || 0 })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Score {match.teamB}
              </label>
              <input
                type="number"
                min="0"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                value={prediction.predictedScoreB}
                onChange={(e) => setPrediction({ ...prediction, predictedScoreB: parseInt(e.target.value) || 0 })}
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
              {loading ? 'Validation...' : existingBet ? 'Modifier' : 'Valider'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}