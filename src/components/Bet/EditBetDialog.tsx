import React, { useState } from 'react';
import { Bet } from '../../types/models';
import { X } from 'lucide-react';

interface Props {
  bet: Bet;
  open: boolean;
  onClose: () => void;
  onSave: (bet: Bet) => void;
}

export default function EditBetDialog({ bet, open, onClose, onSave }: Props) {
  const [formData, setFormData] = useState<Bet>({ ...bet });

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const matchDate = new Date(bet.match.dateMatch);
  const now = new Date();
  const isMatchStarted = matchDate < now;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Modifier le pari</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="mb-6">
          <div className="text-lg font-medium text-gray-900 mb-2">
            {bet.match.teamA} vs {bet.match.teamB}
          </div>
          <div className="text-sm text-gray-500 mb-2">
            {new Date(bet.match.dateMatch).toLocaleString()}
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
            <div>
              Cote {bet.match.teamA}: {bet.match.quoteTeamA}
            </div>
            <div>
              Cote {'Draw'}: {bet.match.quoteDraw}
            </div>
            <div>
              Cote {bet.match.teamB}: {bet.match.quoteTeamB}
            </div>
          </div>
        </div>

        {isMatchStarted ? (
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-yellow-700">
                  Le match a déjà commencé. Vous ne pouvez plus modifier votre pari.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Score {bet.match.teamA}
                </label>
                <input
                  type="number"
                  min="0"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                  value={formData.predictedScoreA}
                  onChange={(e) => setFormData({ ...formData, predictedScoreA: parseInt(e.target.value) || 0 })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Score {bet.match.teamB}
                </label>
                <input
                  type="number"
                  min="0"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                  value={formData.predictedScoreB}
                  onChange={(e) => setFormData({ ...formData, predictedScoreB: parseInt(e.target.value) || 0 })}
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
                className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-md"
              >
                Enregistrer
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}