import React from 'react';
import { FiCopy, FiExternalLink, FiAlertTriangle, FiCheckCircle, FiClock } from 'react-icons/fi';
import { copyToClipboard, getScoreColor, getScoreLabel } from '../utils';

interface ChatBubbleProps {
  type: 'user' | 'system' | 'result';
  content: string | React.ReactNode;
  timestamp?: string;
  scanResult?: any;
  onCopy?: (text: string) => void;
}

const ChatBubble: React.FC<ChatBubbleProps> = ({ 
  type, 
  content, 
  timestamp, 
  scanResult,
  onCopy 
}) => {
  const handleCopy = async (text: string) => {
    const success = await copyToClipboard(text);
    if (onCopy) {
      onCopy(success ? 'Copied to clipboard!' : 'Failed to copy');
    }
  };

  const getBubbleStyles = () => {
    switch (type) {
      case 'user':
        return 'bg-blue-600 text-white ml-auto max-w-xs';
      case 'system':
        return 'bg-gray-100 text-gray-800 max-w-md';
      case 'result':
        return 'bg-white border border-gray-200 text-gray-800 max-w-2xl';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getScoreStyles = (score: number) => {
    const color = getScoreColor(score);
    switch (color) {
      case 'green':
        return 'bg-green-100 text-green-800';
      case 'yellow':
        return 'bg-yellow-100 text-yellow-800';
      case 'red':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const renderScanResult = () => {
    if (!scanResult || type !== 'result') return null;

    const { results } = scanResult;
    const scoreColor = getScoreColor(results.realityScore);
    const scoreLabel = getScoreLabel(results.realityScore);

    return (
      <div className="space-y-4">
        {/* Reality Score Header */}
        <div className="text-center">
          <div className={`inline-flex flex-col items-center gap-3 px-6 py-4 rounded-full font-semibold ${getScoreStyles(results.realityScore)}`}>
            <div className="text-center">
              <div className="text-4xl font-bold mb-1">{results.realityScore}/100</div>
              <div className="text-xs uppercase tracking-wider opacity-90">REALITY SCORE</div>
            </div>
            <div className="px-4 py-2 bg-white bg-opacity-20 rounded-full">
              <span className="text-sm font-medium">{scoreLabel}</span>
            </div>
          </div>
          {results.tagline && (
            <p className="text-gray-600 mt-3 italic text-sm">{results.tagline}</p>
          )}
        </div>

        {/* Plan-specific content */}
        {scanResult.plan === 'free' ? (
          <div className="space-y-3">
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Review Summary</h4>
              <p className="text-gray-600 text-sm">{results.reviewSummary}</p>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Notable Highlights</h4>
              <ul className="space-y-1">
                {results.notableHighlights?.map((highlight: string, index: number) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                    <FiCheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Potential Red Flags</h4>
              <ul className="space-y-1">
                {results.potentialRedFlags?.map((flag: string, index: number) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                    <FiAlertTriangle className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                    <span>{flag}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Deep Analysis Results */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <h5 className="font-semibold text-gray-800 text-sm">Review Bias & Authenticity</h5>
                <p className="text-2xl font-bold text-blue-600">{results.parameters?.reviewBiasAuthenticity?.score || 'N/A'}</p>
                <p className="text-xs text-gray-500">Weight: 50%</p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <h5 className="font-semibold text-gray-800 text-sm">Listing Oversell</h5>
                <p className="text-2xl font-bold text-blue-600">{results.parameters?.listingOversellExpectationGap?.score || 'N/A'}</p>
                <p className="text-xs text-gray-500">Weight: 40%</p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-lg">
                <h5 className="font-semibold text-gray-800 text-sm">Host Behavior</h5>
                <p className="text-2xl font-bold text-blue-600">{results.parameters?.hostBehavior?.score || 'N/A'}</p>
                <p className="text-xs text-gray-500">Weight: 10%</p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Top Red Flags</h4>
              <ul className="space-y-1">
                {results.topRedFlags?.map((flag: string, index: number) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-gray-600">
                    <FiAlertTriangle className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                    <span>{flag}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-xs text-gray-500 space-y-1">
              <p>{results.reviewVolumeComment}</p>
              <p>{results.bookingRatioComment}</p>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2 pt-2 border-t border-gray-100">
          <button
            onClick={() => handleCopy(JSON.stringify(scanResult, null, 2))}
            className="flex items-center gap-2 px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <FiCopy className="w-4 h-4" />
            Copy Results
          </button>
          <button
            onClick={() => window.open(scanResult.metadata?.listingUrl || '#', '_blank')}
            className="flex items-center gap-2 px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <FiExternalLink className="w-4 h-4" />
            View Listing
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className={`flex ${type === 'user' ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`rounded-2xl px-4 py-3 shadow-sm ${getBubbleStyles()}`}>
        {type === 'result' ? (
          renderScanResult()
        ) : (
          <div className="flex items-center gap-2">
            {type === 'system' && <FiClock className="w-4 h-4 text-gray-400" />}
            <span className="text-sm">{content}</span>
          </div>
        )}
        
        {timestamp && (
          <div className={`text-xs mt-2 ${type === 'user' ? 'text-blue-200' : 'text-gray-400'}`}>
            {timestamp}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatBubble; 