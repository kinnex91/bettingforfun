import React, { useEffect } from 'react';
import { Heart } from 'lucide-react';

export default function DonateButton() {
  useEffect(() => {
    // Initialize PayPal Button after rendering
    if (window.paypal) {
      window.paypal.Buttons({
        createOrder: function (data, actions) {
          return actions.order.create({
            purchase_units: [
              {
                amount: {
                  value: '1.00', // Donation amount
                },
              },
            ],
          });
        },
        onApprove: function (data, actions) {
          return actions.order.capture().then(function (details) {
            alert(`Thank you for your donation, ${details.payer.name.given_name}!`);
          });
        },
        onError: function (err) {
          console.error('PayPal Donation Error:', err);
          alert('Something went wrong. Please try again.');
        },
      }).render('#paypal-donate-button-container');
    }
  }, []);

  return (
    <div className="flex flex-col items-center p-4 border-t">
      <div id="paypal-donate-button-container" className="w-full"></div>
      <p className="text-sm text-gray-500 mt-2">Support us with €1!</p>
    </div>
  );
}
