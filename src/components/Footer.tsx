import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-blue-400">BookYolo</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              AI-powered reality check tool for Airbnb listings. Get the truth before you book.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">Scan Listing</a></li>
              <li><a href="/history" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">Scan History</a></li>
              <li><a href="/account" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">Account</a></li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Features</h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">Reality Score</a></li>
              <li><a href="/" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">Red Flag Detection</a></li>
              <li><a href="/" className="text-gray-300 hover:text-blue-400 transition-colors text-sm">AI Analysis</a></li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white">Contact</h4>
            <p className="text-gray-300 text-sm">Email: support@bookyolo.ai</p>
            <p className="text-gray-300 text-sm">Follow us on social media</p>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            &copy; 2024 BookYolo. All rights reserved. | AI-powered Airbnb analysis tool
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 