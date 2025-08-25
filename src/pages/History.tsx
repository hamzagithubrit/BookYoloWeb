import React from 'react';
import { Clock, ExternalLink, Copy, Share2 } from 'lucide-react';

interface ScanHistoryItem {
  id: string;
  listingUrl: string;
  listingTitle: string;
  realityScore: number;
  label: string;
  scanDate: string;
  cached: boolean;
}

const History: React.FC = () => {
  // Mock data - replace with actual API call
  const scanHistory: ScanHistoryItem[] = [
    {
      id: '1',
      listingUrl: 'https://airbnb.com/rooms/123',
      listingTitle: 'Cozy Downtown Apartment',
      realityScore: 78,
      label: 'Looks Legit',
      scanDate: '2024-01-15T10:30:00Z',
      cached: false
    },
    {
      id: '2',
      listingUrl: 'https://airbnb.com/rooms/456',
      listingTitle: 'Beachfront Villa',
      realityScore: 45,
      label: 'Proceed with Caution',
      scanDate: '2024-01-10T14:20:00Z',
      cached: true
    },
    {
      id: '3',
      listingUrl: 'https://airbnb.com/rooms/789',
      listingTitle: 'Mountain Cabin',
      realityScore: 92,
      label: 'Highly Recommended',
      scanDate: '2024-01-05T09:15:00Z',
      cached: false
    }
  ];

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#28a745';
    if (score >= 60) return '#ffc107';
    return '#dc3545';
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // Add toast notification here
  };

  const shareResults = (item: ScanHistoryItem) => {
    if (navigator.share) {
      navigator.share({
        title: `Airbnb Reality Check: ${item.listingTitle}`,
        text: `Reality Score: ${item.realityScore}/100 - ${item.label}`,
        url: item.listingUrl
      });
    } else {
      copyToClipboard(item.listingUrl);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Scan History</h1>
          <p className="text-lg text-gray-600">Review your past Airbnb reality checks and share results</p>
        </div>

        {scanHistory.length === 0 ? (
          <div className="text-center py-20">
            <Clock size={64} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-2xl font-semibold text-gray-700 mb-2">No scans yet</h3>
            <p className="text-gray-500">Start by scanning your first Airbnb listing to see it here</p>
          </div>
        ) : (
          <div className="space-y-6">
            {scanHistory.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:transform hover:scale-[1.02] transition-transform">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex justify-between items-center">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.listingTitle}</h3>
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-2 text-gray-600">
                          <Clock size={16} />
                          {formatDate(item.scanDate)}
                        </span>
                        {item.cached && (
                          <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full uppercase">
                            Cached
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <div className="text-center min-w-[120px]">
                      <div 
                        className="w-20 h-20 border-4 rounded-full flex flex-col items-center justify-center mx-auto mb-2"
                        style={{ borderColor: getScoreColor(item.realityScore) }}
                      >
                        <span className="text-2xl font-bold text-gray-900">{item.realityScore}</span>
                        <span className="text-sm text-gray-500">/100</span>
                      </div>
                      <span className="text-sm text-gray-600 font-medium">{item.label}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-gray-50">
                  <div className="flex gap-3 flex-wrap">
                    <button 
                      className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      onClick={() => window.open(item.listingUrl, '_blank')}
                    >
                      <ExternalLink size={16} />
                      <span>View Listing</span>
                    </button>
                    
                    <button 
                      className="flex items-center gap-2 px-4 py-2 bg-white text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                      onClick={() => shareResults(item)}
                    >
                      <Share2 size={16} />
                      <span>Share</span>
                    </button>
                    
                    <button 
                      className="flex items-center gap-2 px-4 py-2 bg-white text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                      onClick={() => copyToClipboard(item.listingUrl)}
                    >
                      <Copy size={16} />
                      <span>Copy URL</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default History; 