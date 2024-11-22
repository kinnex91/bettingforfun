import React from 'react';
import { X } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function CookiePolicy({ isOpen, onClose }: Props) {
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
          <h1>Cookie Policy</h1>

          <p><strong>Last Updated:</strong> March 17, 2024</p>

          <p>This Cookie Policy explains how www.betforfun.devforever.ovh ("we", "us", or "our") uses cookies and similar technologies to recognize you when you visit our website. It explains what these technologies are and why we use them, as well as your rights to control our use of them.</p>

          <h2>What are cookies?</h2>

          <p>Cookies are small data files that are placed on your computer or mobile device when you visit a website. Cookies are widely used by website owners in order to make their websites work, or to work more efficiently, as well as to provide reporting information.</p>

          <h2>Why do we use cookies?</h2>

          <p>We use cookies for several reasons:</p>
          <ul>
            <li>Essential cookies: These are required for the operation of our website</li>
            <li>Analytical/performance cookies: These allow us to recognize and count visitors and see how they move around our website</li>
            <li>Functionality cookies: These are used to recognize you when you return to our website</li>
            <li>Targeting cookies: These record your visit to our website, the pages you have visited and the links you have followed</li>
          </ul>

          <h2>Types of cookies we use</h2>

          <h3>Essential Website Cookies</h3>
          <p>These cookies are strictly necessary to provide you with services available through our website and to use some of its features, such as access to secure areas.</p>

          <h3>Analytics and Performance Cookies</h3>
          <p>These cookies are used to analyze how visitors use our website and to monitor website performance. This allows us to provide a high-quality experience by customizing our offering and quickly identifying and fixing any issues that arise.</p>

          <h3>Functionality Cookies</h3>
          <p>These cookies are used to recognize you when you return to our website. This enables us to personalize our content for you and remember your preferences.</p>

          <h2>How can you control cookies?</h2>

          <p>You have the right to decide whether to accept or reject cookies. You can exercise your cookie rights by setting your preferences in your web browser. As the means by which you can refuse cookies through your web browser controls vary from browser to browser, you should visit your browser's help menu for more information.</p>

          <h2>How often will we update this Cookie Policy?</h2>

          <p>We may update this Cookie Policy from time to time in order to reflect, for example, changes to the cookies we use or for other operational, legal or regulatory reasons. Please therefore re-visit this Cookie Policy regularly to stay informed about our use of cookies and related technologies.</p>

          <h2>More information</h2>

          <p>If you have any questions about our use of cookies or other technologies, please email us at contact@devforever.ovh</p>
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
    </div>
  );
}