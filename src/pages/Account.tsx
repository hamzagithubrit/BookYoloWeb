import React, { useState } from 'react';
import { User, CreditCard, Shield, Zap, Crown } from 'lucide-react';
import { useAuthContext } from '../context/AuthProvider';

const Account: React.FC = () => {
  const { user, isAuthenticated, isLoading, logout } = useAuthContext();
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    email: user?.email || ''
  });

  // Update editForm when user data changes
  React.useEffect(() => {
    if (user?.email) {
      setEditForm({ email: user.email });
    }
  }, [user?.email]);

  const handleEdit = () => {
    setIsEditing(true);
    setEditForm({ email: user?.email || '' });
  };

  const handleSave = () => {
    // In a real app, this would update the user profile
    console.log('Saving profile:', editForm);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditForm({ email: user?.email || '' });
  };

  const handleUpgrade = () => {
    // Redirect to Stripe checkout
    console.log('Redirecting to upgrade...');
  };

  const handleLogout = async () => {
    const result = await logout();
    if (result.success) {
      // Redirect to home page after logout
      window.location.href = '/';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getPlanFeatures = (plan: string) => {
    if (plan === 'deep-analysis') {
      return [
        'GPT-4o AI Analysis',
        'Full Reality Score Model',
        '25+ Parameter Analysis',
        'Unlimited Scans',
        'Priority Support'
      ];
    }
    return [
      'GPT-3.5 Review Analysis',
      'Basic Red Flag Detection',
      '100 Scans per Year',
      'Community Support'
    ];
  };

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading account...</p>
        </div>
      </div>
    );
  }

  // Show error if not authenticated
  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Please log in to view your account.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Account</h1>
          <p className="text-lg text-gray-600">Manage your profile and subscription</p>
        </div>

        <div className="space-y-8">
          {/* Profile Section */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                <User size={28} className="text-blue-600" />
                Profile Information
              </h2>
              {!isEditing && (
                <button 
                  onClick={handleEdit} 
                  className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                >
                  Edit Profile
                </button>
              )}
            </div>

            {!isEditing ? (
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="font-semibold text-gray-600">Email:</span>
                  <span className="text-gray-900">{user.email}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="font-semibold text-gray-600">Member Since:</span>
                  <span className="text-gray-900">{formatDate(user.created_at)}</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="font-semibold text-gray-600">Last Scan:</span>
                  <span className="text-gray-900">
                    {user.created_at ? formatDate(user.created_at) : 'Never'}
                  </span>
                </div>
              </div>
            ) : (
              <div className="max-w-md">
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    value={editForm.email}
                    onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="flex gap-3">
                  <button 
                    onClick={handleSave} 
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Save Changes
                  </button>
                  <button 
                    onClick={handleCancel} 
                    className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Current Plan */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                <Crown size={28} className="text-blue-600" />
                Current Plan
              </h2>
              {user.plan === 'free' && (
                <button 
                  onClick={handleUpgrade} 
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Upgrade to Deep Analysis
                </button>
              )}
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                <span className={`px-4 py-2 rounded-full text-sm font-bold uppercase ${
                  user.plan === 'deep-analysis' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-400 text-white'
                }`}>
                  {user.plan === 'deep-analysis' ? 'Deep Analysis' : 'Free Plan'}
                </span>
                {user.plan === 'deep-analysis' && (
                  <span className="text-lg font-semibold text-gray-700">$8/year</span>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-gray-50 rounded-xl">
                  <span className="text-3xl font-bold text-blue-600 block">{user.scan_count}</span>
                  <span className="text-sm text-gray-600 uppercase font-semibold">Scans Used</span>
                </div>
                <div className="text-center p-6 bg-gray-50 rounded-xl">
                  <span className="text-3xl font-bold text-blue-600 block">{user.scan_limit}</span>
                  <span className="text-sm text-gray-600 uppercase font-semibold">Scan Limit</span>
                </div>
                <div className="text-center p-6 bg-gray-50 rounded-xl">
                  <span className="text-3xl font-bold text-blue-600 block">
                    {Math.round((user.scan_count / user.scan_limit) * 100)}%
                  </span>
                  <span className="text-sm text-gray-600 uppercase font-semibold">Usage</span>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-800 mb-3 text-lg">Plan Features:</h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {getPlanFeatures(user.plan).map((feature, index) => (
                    <li key={index} className="flex items-center gap-3 text-gray-600">
                      <Zap size={18} className="text-blue-600" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Usage Analytics */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3 mb-6">
              <Shield size={28} className="text-blue-600" />
              Usage Analytics
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-gray-50 rounded-xl hover:transform hover:scale-105 transition-transform">
                <div className="text-4xl mb-3">📊</div>
                <h3 className="font-semibold text-gray-800 mb-2">Total Scans</h3>
                <p className="text-3xl font-bold text-blue-600">{user.scan_count}</p>
                <p className="text-sm text-gray-500">This year</p>
              </div>
              
              <div className="text-center p-6 bg-gray-50 rounded-xl hover:transform hover:scale-105 transition-transform">
                <div className="text-4xl mb-3">🎯</div>
                <h3 className="font-semibold text-gray-800 mb-2">Success Rate</h3>
                <p className="text-3xl font-bold text-blue-600">94%</p>
                <p className="text-sm text-gray-500">Accurate predictions</p>
              </div>
              
              <div className="text-center p-6 bg-gray-50 rounded-xl hover:transform hover:scale-105 transition-transform">
                <div className="text-4xl mb-3">⚡</div>
                <h3 className="font-semibold text-gray-800 mb-2">Average Speed</h3>
                <p className="text-3xl font-bold text-blue-600">2.3s</p>
                <p className="text-sm text-gray-500">Per scan</p>
              </div>
            </div>
          </div>

          {/* Billing Section */}
          {user.plan === 'deep-analysis' && (
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3 mb-6">
                <CreditCard size={28} className="text-blue-600" />
                Billing Information
              </h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="font-semibold text-gray-600">Subscription ID:</span>
                  <span className="text-gray-900">N/A</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="font-semibold text-gray-600">Next Billing:</span>
                  <span className="text-gray-900">January 1, 2025</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="font-semibold text-gray-600">Amount:</span>
                  <span className="text-gray-900">$8.00/year</span>
                </div>
              </div>
              
              <div className="flex gap-4 flex-wrap">
                <button className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
                  Update Payment Method
                </button>
                <button className="px-6 py-2 bg-white text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition-colors">
                  Cancel Subscription
                </button>
              </div>
            </div>
          )}

          {/* Logout Section */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3 mb-6">
              <Shield size={28} className="text-red-600" />
              Account Actions
            </h2>
            
            <div className="flex gap-4 flex-wrap">
              <button 
                onClick={handleLogout} 
                className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Logout
              </button>
              <button className="px-6 py-2 bg-white text-red-600 border border-red-600 rounded-lg hover:bg-red-50 transition-colors">
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account; 