import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, AlertTriangle, CheckCircle, Clock, Zap } from 'lucide-react';
import { useAuthContext } from '../context/AuthProvider';

const Scan: React.FC = () => {
  const [url, setUrl] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<any>(null);
  const { user } = useAuthContext();

  const handleScan = async () => {
    if (!url.trim()) return;
    
    setIsScanning(true);
    // Mock scan - replace with actual API call
    setTimeout(() => {
      setScanResult({
        realityScore: 78,
        label: "Looks Legit",
        tagline: "Generally trustworthy with minor concerns",
        redFlags: ["Some reviews mention noise", "Cleaning fee is high"],
        confidence: 0.85
      });
      setIsScanning(false);
    }, 3000);
  };

  const isValidUrl = url.includes('airbnb.com') && url.includes('/rooms/');

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
            Airbnb Reality Check
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Paste an Airbnb listing URL to get AI-powered insights and red flag detection
          </p>
        </div>

        {/* Upgrade Banner for Free Plan Users */}
        {user?.plan === 'free' && (
          <div className="max-w-3xl mx-auto mb-8">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-200 flex items-center justify-between">
              <div className="flex items-center">
                <Zap size={20} className="text-blue-600 mr-3" />
                <div>
                  <h4 className="font-semibold text-blue-800">Unlock deeper insights</h4>
                  <p className="text-blue-600 text-sm">Get comprehensive analysis with our Deep Analysis Plan</p>
                </div>
              </div>
              <Link 
                to="/upgrade" 
                className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
              >
                Upgrade Now
              </Link>
            </div>
          </div>
        )}

        <div className="max-w-3xl mx-auto mb-16">
          <div className="bg-white rounded-2xl shadow-xl p-10">
            <div className="flex gap-4 mb-6">
              <input
                type="url"
                placeholder="https://www.airbnb.com/rooms/..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="flex-1 px-5 py-4 border-2 border-gray-200 rounded-xl text-lg transition-all duration-200 bg-gray-50 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-100 focus:outline-none disabled:bg-gray-50 disabled:text-gray-500"
                disabled={isScanning}
              />
              <button
                onClick={handleScan}
                disabled={!isValidUrl || isScanning}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl text-lg font-semibold transition-all duration-200 hover:from-blue-700 hover:to-blue-800 hover:transform hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none flex items-center gap-3"
              >
                {isScanning ? (
                  <>
                    <Clock className="animate-spin" size={20} />
                    <span>Scanning...</span>
                  </>
                ) : (
                  <>
                    <Search size={20} />
                    <span>Scan Listing</span>
                  </>
                )}
              </button>
            </div>
            
            {url && !isValidUrl && (
              <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                <AlertTriangle size={16} />
                <span>Please enter a valid Airbnb listing URL</span>
              </div>
            )}
          </div>
        </div>

        {isScanning && (
          <div className="max-w-2xl mx-auto mb-16 text-center">
            <div className="bg-white rounded-2xl shadow-xl p-12">
              <Clock className="animate-spin mx-auto text-blue-600 mb-6" size={48} />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Analyzing your listing...</h3>
              <p className="text-gray-600 mb-8">Our AI is examining reviews, host behavior, and listing details</p>
              <div className="space-y-4 max-w-md mx-auto">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <CheckCircle size={16} className="text-green-500" />
                  <span className="text-gray-700">Fetching listing data</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Clock size={16} className="text-blue-500" />
                  <span className="text-gray-700">Analyzing 25+ parameters</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Clock size={16} className="text-blue-500" />
                  <span className="text-gray-700">Generating Reality Score</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {scanResult && (
          <div className="max-w-3xl mx-auto mb-16">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-10 text-center">
                <h2 className="text-3xl font-bold mb-6">Analysis Complete!</h2>
                <div className="space-y-3">
                  <span className="text-sm uppercase tracking-wider opacity-90">Reality Score</span>
                  <div className="text-5xl font-bold">{scanResult.realityScore}/100</div>
                  <span className="text-xl font-semibold bg-white bg-opacity-20 px-6 py-2 rounded-full">
                    {scanResult.label}
                  </span>
                </div>
              </div>
              
              <div className="p-10">
                <p className="text-xl text-gray-700 text-center mb-6 italic">{scanResult.tagline}</p>
                <div className="text-center mb-8">
                  <span className="bg-gray-100 px-4 py-2 rounded-full text-sm text-gray-600">
                    Confidence: {Math.round(scanResult.confidence * 100)}%
                  </span>
                </div>
                
                <div>
                  <h4 className="text-xl font-semibold text-red-600 mb-4">Top Red Flags</h4>
                  <ul className="space-y-3">
                    {scanResult.redFlags.map((flag: string, index: number) => (
                      <li key={index} className="flex items-center gap-3 text-red-600">
                        <AlertTriangle size={16} />
                        <span>{flag}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-12">What We Analyze</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-10 rounded-2xl shadow-lg hover:transform hover:-translate-y-2 transition-transform">
              <div className="text-5xl mb-6">🔍</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Review Bias & Authenticity</h3>
              <p className="text-gray-600 leading-relaxed">Detect fake reviews and analyze sentiment patterns</p>
            </div>
            
            <div className="bg-white p-10 rounded-2xl shadow-lg hover:transform hover:-translate-y-2 transition-transform">
              <div className="text-5xl mb-6">📊</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Listing Oversell Detection</h3>
              <p className="text-gray-600 leading-relaxed">Identify exaggerated descriptions and photo manipulation</p>
            </div>
            
            <div className="bg-white p-10 rounded-2xl shadow-lg hover:transform hover:-translate-y-2 transition-transform">
              <div className="text-5xl mb-6">👤</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Host Behavior Analysis</h3>
              <p className="text-gray-600 leading-relaxed">Evaluate response rates, cancellation policies, and superhost status</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scan;