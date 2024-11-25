import React, { useState } from 'react';
import axios from 'axios';
import { RefreshCw } from 'lucide-react';

export default function UserProfile() {
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleChangePassword = async () => {
    if (!newPassword) {
      setError('Please enter a new password.');
      return;
    }
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      const response = await axios.post('/auth/protectedChangePassword', {
        newPassword,
      });
      setSuccess('Password changed successfully!');
      setNewPassword('');
    } catch (error: any) {
     // setError(error.response?.data?.message || 'Failed to change password.');
     setError(error.response?.data?.message || 'This function is not yet implemented.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center block w-full bg-gray-100">
      <div className="bg-white shadow-md rounded-md p-6 w-full max-w-sm space-y-4">
        <h1 className="text-xl font-semibold text-gray-900 text-center">
          Change Password
        </h1>

        {/* Input for new password */}
        <div>
          <label
            htmlFor="newPassword"
            className="block text-sm font-medium text-gray-700"
          >
            New Password
          </label>
          <input
            type="password"
            id="newPassword"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder="Enter new password"
          />
        </div>

        {/* Display success or error messages */}
        {success && (
          <div className="text-green-600 bg-green-100 border border-green-200 rounded-md p-2 text-sm">
            {success}
          </div>
        )}
        {error && (
          <div className="text-red-600 bg-red-100 border border-red-200 rounded-md p-2 text-sm">
            {error}
          </div>
        )}

        {/* Change Password Button */}
        <button
          onClick={handleChangePassword}
          disabled={loading}
          className="w-full inline-flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading ? (
            <RefreshCw className="h-5 w-5 mr-2 animate-spin" />
          ) : (
            <RefreshCw className="h-5 w-5 mr-2" />
          )}
          Change Password
        </button>
      </div>
    </div>
  );
}
