import React, { useState, useEffect, useRef } from 'react';
import { useAuthContext } from '../context/AuthProvider';
import { useScan } from '../hooks/useScan';
import { scanListing } from '../services/api';
import LogoHeader from '../components/LogoHeader';
import ChatBubble from '../components/ChatBubble';
import TypingDots from '../components/TypingDots';
import { formatDateTime } from '../utils';

interface ChatMessage {
  id: string;
  type: 'user' | 'system' | 'result';
  content: string | React.ReactNode;
  timestamp: string;
  scanResult?: any;
}

const Chat: React.FC = () => {
  const { user, isAuthenticated } = useAuthContext();
  const { 
    isScanning, 
    currentScan, 
    scanHistory, 
    error, 
    performScan, 
    clearError 
  } = useScan();
  
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      type: 'system',
      content: 'Welcome to BookYolo! Paste an Airbnb listing URL to get started with your reality check.',
      timestamp: new Date().toISOString()
    }
  ]);
  
  const [inputUrl, setInputUrl] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Load scan history on mount
  useEffect(() => {
    if (scanHistory.length > 0) {
      const historyMessages = scanHistory.map(scan => ({
        id: scan.id,
        type: 'result' as const,
        content: `Scan result for ${scan.listingTitle}`,
        timestamp: scan.scanDate,
        scanResult: scan
      }));
      
      setMessages(prev => [...prev, ...historyMessages]);
    }
  }, [scanHistory]);

  // Show toast message
  const showToastMessage = (message: string) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  // Handle scan submission
  const handleScan = async () => {
    if (!inputUrl.trim()) return;
    
    // Add user message
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      type: 'user',
      content: inputUrl,
      timestamp: new Date().toISOString()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputUrl('');
    
    // Add typing indicator
    const typingMessage: ChatMessage = {
      id: `typing-${Date.now()}`,
      type: 'system',
      content: <TypingDots size="lg" />,
      timestamp: new Date().toISOString()
    };
    
    setMessages(prev => [...prev, typingMessage]);
    
    try {
      const plan = user?.plan || 'free';
      const result = await performScan(inputUrl, plan);
      
      if (result.success && result.result) {
        // Remove typing indicator and add result
        setMessages(prev => prev.filter(msg => msg.id !== typingMessage.id));
        
        const resultMessage: ChatMessage = {
          id: `result-${Date.now()}`,
          type: 'result',
          content: `Scan completed for ${result.result.metadata?.listingId || 'listing'}`,
          timestamp: new Date().toISOString(),
          scanResult: result.result
        };
        
        setMessages(prev => [...prev, resultMessage]);
        showToastMessage('Scan completed successfully!');
      } else {
        // Remove typing indicator and add error
        setMessages(prev => prev.filter(msg => msg.id !== typingMessage.id));
        
        const errorMessage: ChatMessage = {
          id: `error-${Date.now()}`,
          type: 'system',
          content: `Error: ${result.error}`,
          timestamp: new Date().toISOString()
        };
        
        setMessages(prev => [...prev, errorMessage]);
        showToastMessage('Scan failed. Please try again.');
      }
    } catch (error) {
      // Remove typing indicator and add error
      setMessages(prev => prev.filter(msg => msg.id !== typingMessage.id));
      
      const errorMessage: ChatMessage = {
        id: `error-${Date.now()}`,
        type: 'system',
        content: 'An unexpected error occurred. Please try again.',
        timestamp: new Date().toISOString()
      };
      
      setMessages(prev => [...prev, errorMessage]);
      showToastMessage('An unexpected error occurred.');
    }
  };

  // Handle Enter key press
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleScan();
    }
  };

  // Handle copy action
  const handleCopy = (message: string) => {
    showToastMessage(message);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <LogoHeader version="v1.0.0" />
      
      {/* Chat Container */}
      <div className="max-w-4xl mx-auto px-4 pb-20">
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
          {/* Chat Messages */}
          <div className="h-96 overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <ChatBubble
                key={message.id}
                type={message.type}
                content={message.content}
                timestamp={formatDateTime(message.timestamp)}
                scanResult={message.scanResult}
                onCopy={handleCopy}
              />
            ))}
            <div ref={messagesEndRef} />
          </div>
          
          {/* Input Area */}
          <div className="border-t border-gray-200 p-4 bg-gray-50">
            <div className="flex gap-3">
              <input
                ref={inputRef}
                type="url"
                placeholder="Paste Airbnb listing URL here..."
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                onKeyPress={handleKeyPress}
                disabled={isScanning}
                className="flex-1 input-field"
              />
              <button
                onClick={handleScan}
                disabled={!inputUrl.trim() || isScanning}
                className="btn btn-primary px-6"
              >
                {isScanning ? (
                  <div className="flex items-center gap-2">
                    <TypingDots size="sm" />
                    <span>Scanning...</span>
                  </div>
                ) : (
                  'Scan'
                )}
              </button>
            </div>
            
            {/* Error Display */}
            {error && (
              <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-700 text-sm">{error}</p>
                <button
                  onClick={clearError}
                  className="text-red-500 text-xs underline mt-1"
                >
                  Dismiss
                </button>
              </div>
            )}
            
            {/* Plan Info */}
            {user && (
              <div className="mt-3 text-center">
                <p className="text-xs text-gray-500">
                  {user.plan === 'free' 
                    ? `Free Plan: ${user.scan_count}/${user.scan_limit} scans used`
                    : 'Deep Analysis Plan: Unlimited scans'
                  }
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-4 right-4 bg-gray-800 text-white px-4 py-2 rounded-lg shadow-lg z-50">
          {toastMessage}
        </div>
      )}
    </div>
  );
};

export default Chat; 