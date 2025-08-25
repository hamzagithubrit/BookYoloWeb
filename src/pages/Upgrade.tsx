import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Zap, Crown, ArrowRight } from 'lucide-react';
import { useAuthContext } from '../context/AuthProvider';
import Footer from '../components/Footer';

const Upgrade: React.FC = () => {
  const { user } = useAuthContext();

  const handleUpgrade = () => {
    // This will be integrated with Stripe
    console.log('Redirecting to Stripe checkout...');
    // In a real implementation, this would redirect to Stripe
    window.open('https://buy.stripe.com/test_...', '_blank');
  };

  const plans = [
    {
      name: 'Free Plan',
      price: '$0',
      interval: 'always free',
      features: [
        'Qualitative review analysis (GPT-3.5)',
        'Basic red flag detection',
        '100 scans per year',
        'Personal use only'
      ],
      current: user?.plan === 'free',
      cta: 'Current Plan',
      disabled: true
    },
    {
      name: 'Deep Analysis Plan',
      price: '$8',
      interval: 'per year',
      features: [
        'Reality Score + Deep NLP (GPT-4o)',
        '25+ parameters analyzed',
        'No scan limits (fair use)',
        'Personal use',
        'Priority support'
      ],
      highlight: true,
      cta: 'Upgrade Now',
      action: handleUpgrade
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* REMOVED THE HEADER IMPORT - Using the shared Header from App.tsx */}
      
      <main className="flex-grow py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Upgrade Your Plan</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Unlock deeper insights and advanced analysis for your Airbnb bookings
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`rounded-2xl p-8 ${
                  plan.highlight
                    ? 'bg-gradient-to-br from-blue-600 to-blue-800 text-white shadow-xl transform scale-105'
                    : 'bg-white text-gray-900 shadow-lg'
                } ${plan.current ? 'ring-2 ring-blue-500' : ''}`}
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold">{plan.name}</h3>
                  {plan.highlight && <Crown size={24} className="text-yellow-300" />}
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="ml-2 text-lg opacity-80">/{plan.interval}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <Check
                        size={20}
                        className={`mt-0.5 mr-3 flex-shrink-0 ${
                          plan.highlight ? 'text-green-300' : 'text-green-500'
                        }`}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={plan.action}
                  disabled={plan.disabled}
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-all ${
                    plan.highlight
                      ? 'bg-white text-blue-700 hover:bg-gray-100 hover:transform hover:-translate-y-0.5'
                      : plan.current
                      ? 'bg-gray-200 text-gray-700 cursor-not-allowed'
                      : 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                  } flex items-center justify-center gap-2`}
                >
                  {plan.cta}
                  {plan.highlight && <ArrowRight size={18} />}
                </button>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Frequently Asked Questions</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">What payment methods do you accept?</h4>
                <p className="text-gray-600">We accept all major credit cards through our secure Stripe payment processor.</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Can I cancel anytime?</h4>
                <p className="text-gray-600">Yes, you can cancel your subscription at any time. You'll still have access until the end of your billing period.</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">What's the difference between the plans?</h4>
                <p className="text-gray-600">The Free Plan uses GPT-3.5 for basic review analysis, while the Deep Analysis Plan uses GPT-4o for comprehensive analysis of 25+ parameters.</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Is there a free trial?</h4>
                <p className="text-gray-600">New users get one free Deep Analysis scan upon registration and occasional free scans based on usage patterns.</p>
              </div>
            </div>
            
            <div className="mt-8 text-center">
              <p className="text-gray-600">
                Need help? Contact us at{' '}
                <a href="mailto:support@bookyolo.com" className="text-blue-600 hover:underline">
                  support@bookyolo.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Upgrade;