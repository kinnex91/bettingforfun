import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';
import Translate from '../Translate';

export default function PublicTermsOfServicePage() {
  const navigate = useNavigate();

  return (
    <>
<Translate />
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8 relative">
        <button
          onClick={() => navigate('/')}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
          aria-label="Close"
        >
          <X className="h-6 w-6" />
        </button>

        <div className="prose max-w-none mb-16">
          <h2 className="text-center text-2xl font-bold text-gray-700 mb-8">Terms of Service</h2>
          
          <p className="mb-6">Welcome to <strong>Predicting for Fun Free</strong>! By accessing or using our platform, you agree to be bound by the following terms and conditions:</p>
          
          <h3 className="text-xl font-semibold text-gray-700 mt-8">1. Free-to-Play</h3>
          <p>This platform is strictly for entertainment purposes only. No real money or monetary transactions are involved, and all bets placed are virtual and non-transferable.</p>
          
          <h3 className="text-xl font-semibold text-gray-700 mt-8">2. Eligibility</h3>
          <p>You must be at least 18 years old or the legal age in your jurisdiction to use this platform. By using the platform, you confirm that you meet this requirement.</p>
          
          <h3 className="text-xl font-semibold text-gray-700 mt-8">3. Responsible Use</h3>
          <p>Please use this platform responsibly. Any misuse, including attempts to monetize virtual credits or engage in prohibited activities, may result in a ban or suspension from the platform.</p>
          
          <h3 className="text-xl font-semibold text-gray-700 mt-8">4. No Liability</h3>
          <p>We are not responsible for any personal, financial, or emotional damages resulting from your use of this platform. It is intended solely for entertainment.</p>
          
          <h3 className="text-xl font-semibold text-gray-700 mt-8">5. Privacy</h3>
          <p>We value your privacy and will not share your personal information with third parties without your consent. Please review our <a href="/privacy" className="text-blue-600 hover:text-blue-800">Privacy Policy</a> for more details.</p>
          
          <h3 className="text-xl font-semibold text-gray-700 mt-8">6. Changes to Terms</h3>
          <p>We reserve the right to update or modify these terms at any time without prior notice. Continued use of the platform constitutes acceptance of the updated terms.</p>
          
          <h3 className="text-xl font-semibold text-gray-700 mt-8">7. Contact</h3>
          <p>If you have any questions or concerns about these terms, please contact us at <a href="mailto:contact@devforever.ovh" className="text-blue-600 hover:text-blue-800">contact@devforever.ovh</a>.</p>
          
          <p className="text-center mt-12 text-gray-600">© 2024 Predicting for Fun Free. All Rights Reserved.</p>
        </div>

        <div className="flex justify-end">
          <button
            onClick={() => navigate('/')}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  </>);
}