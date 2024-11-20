import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Loader2 } from 'lucide-react';

export default function VerifyEmailPage() {
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const token = searchParams.get('token');
  const API_BASE_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const verifyEmail = async () => {
      if (!token) {
        setError('Token manquant');
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get(`${API_BASE_URL}/auth/verify-email?token=${token}`);

        if (response.data.message === 'Email successfully verified') {
          setLoading(false);
          toast.success(
            'Email vérifié avec succès. Veuillez attendre la validation de votre compte par l\'administrateur.',
            { autoClose: 5000 }
          );
          setTimeout(() => {
            navigate('/login');
          }, 6000);
        } else {
          throw new Error('Une erreur est survenue lors de la vérification');
        }
      } catch (error) {
        setError('Erreur lors de la vérification. Veuillez réessayer.');
        setLoading(false);
        toast.error('Échec de la vérification de l\'email');
      }
    };

    verifyEmail();
  }, [token, navigate, API_BASE_URL]);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-md p-8 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Vérification de l'email
        </h1>

        {loading ? (
          <div className="flex flex-col items-center space-y-4">
            <Loader2 className="h-8 w-8 text-indigo-600 animate-spin" />
            <p className="text-gray-600">Vérification en cours...</p>
          </div>
        ) : error ? (
          <div className="text-red-600 bg-red-50 p-4 rounded-md">
            {error}
          </div>
        ) : (
          <div className="text-green-600 bg-green-50 p-4 rounded-md">
            Vérification réussie. Redirection en cours...
          </div>
        )}
      </div>
    </div>
  );
}