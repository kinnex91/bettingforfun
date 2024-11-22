import React, { useState } from 'react';
import { X } from 'lucide-react';
import CookiePolicy from './CookiePolicy';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function PrivacyPolicy({ isOpen, onClose }: Props) {
  const [showCookiePolicy, setShowCookiePolicy] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center overflow-y-auto">
      <div className="bg-white p-8 rounded-lg max-w-4xl mx-4 my-8 relative">
        {/* Top close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
          aria-label="Close"
        >
          <X className="h-6 w-6" />
        </button>

        <div className="prose max-w-none mb-16">
          {/* Content remains the same */}
          <p><strong>Privacy Policy</strong></p>

          <p><strong>Effective Date:</strong> March 17, 2024</p>

          <p>www.betforfun.devforever.ovh ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you use our website ("Website"). By accessing or using our Website, you agree to the terms of this Privacy Policy.</p>

          <p><strong>1. Information We Collect</strong></p>

          <p><strong>a. Personal Information</strong><br />
          - Name, email address, and other contact details when you register on our Website.<br />
          - Optional profile details you choose to provide (e.g., username, avatar).</p>

          <p><strong>b. Usage Data</strong><br />
          - Information about your interactions with the Website (e.g., pages viewed, time spent).<br />
          - Device information (e.g., IP address, browser type, and operating system).</p>

          <p><strong>c. Cookies and Tracking</strong><br />
          - Cookies and similar technologies to improve user experience and analyze traffic. See our <button 
              onClick={(e) => {
                e.preventDefault();
                setShowCookiePolicy(true);
              }}
              className="text-blue-600 hover:text-blue-800 underline"
            >Cookie Policy</button> for more details.</p>

          <p><strong>2. How We Use Your Information</strong></p>

          <p>We use the information we collect for the following purposes:<br />
          - To provide and maintain the Website and its features.<br />
          - To personalize your experience (e.g., showing relevant content).<br />
          - To send you updates, promotional offers, or important notifications.<br />
          - To monitor and improve the Website's performance and security.</p>

          <p><strong>3. Sharing Your Information</strong></p>

          <p>We do not sell your personal information. However, we may share your information in these cases:<br />
          - <strong>With Service Providers:</strong> To host, manage, and operate the Website (e.g., hosting platforms, analytics providers).<br />
          - <strong>For Legal Compliance:</strong> To comply with legal obligations or enforce our rights.</p>

          <p><strong>4. Data Security</strong></p>

          <p>We prioritize protecting your data and use industry-standard measures to secure it. However, no system is completely secure, and we cannot guarantee absolute data security.</p>

          <p><strong>5. Your Choices and Rights</strong></p>

          <p>- <strong>Access and Update:</strong> You can view and update your profile information in your account settings.<br />
          - <strong>Opt-out:</strong> You can unsubscribe from promotional emails using the link provided in the email.<br />
          - <strong>Account Deletion:</strong> Contact us at contact@devforever.ovh if you wish to delete your account.</p>

          <p><strong>6. Children's Privacy</strong></p>

          <p>Our Website is intended for users aged 18 and older. We do not knowingly collect personal information from individuals under 18.</p>

          <p><strong>7. Third-Party Links</strong></p>

          <p>Our Website may contain links to third-party websites or services. We are not responsible for their privacy practices or content.</p>

          <p><strong>8. Changes to This Privacy Policy</strong></p>

          <p>We may update this Privacy Policy to reflect changes in our practices or for legal reasons. We will notify you of any significant changes by updating the "Effective Date" at the top of this page. Your continued use of the Website after changes are posted constitutes acceptance of the updated policy.</p>

          <p><strong>9. Contact Us</strong></p>

          <p>If you have any questions or concerns about this Privacy Policy, please contact us:</p>

          <p><strong>Email:</strong> contact@devforever.ovh</p>
        </div>

        {/* Bottom close button */}
        <div className="absolute bottom-4 right-4">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
          >
            Fermer
          </button>
        </div>
      </div>

      <CookiePolicy 
        isOpen={showCookiePolicy}
        onClose={() => setShowCookiePolicy(false)}
      />
    </div>
  );
}