import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useFundraiserStore } from '../store/fundraiserStore';
import { useAuthStore } from '../store/authStore';
import { motion } from 'framer-motion';
import { Share2, Heart, Calendar, ArrowLeft } from 'lucide-react';

const FundraiserDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getFundraiser } = useFundraiserStore();
  const { isAuthenticated, toggleModal } = useAuthStore();
  const [donationAmount, setDonationAmount] = useState('25');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const fundraiser = id ? getFundraiser(id) : undefined;
  
  if (!fundraiser) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center bg-white p-8 rounded-lg shadow-md max-w-md w-full">
          <h2 className="text-2xl font-display font-bold text-gray-900 mb-4">Fundraiser Not Found</h2>
          <p className="text-gray-600 mb-6">
            The fundraiser you're looking for doesn't exist or has been removed.
          </p>
          <Link
            to="/browse"
            className="py-2 px-6 bg-primary-700 text-white rounded-md font-medium hover:bg-primary-800 transition-colors"
          >
            Browse Fundraisers
          </Link>
        </div>
      </div>
    );
  }
  
  const percentRaised = Math.min((fundraiser.raised / fundraiser.goal) * 100, 100);
  
  const handleDonate = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      toggleModal(true);
      return;
    }
    
    setIsProcessing(true);
    
    // Simulate donation processing
    setTimeout(() => {
      setIsProcessing(false);
      setShowSuccess(true);
      
      // Hide success message after 3 seconds
      setTimeout(() => {
        setShowSuccess(false);
      }, 3000);
    }, 1500);
  };
  
  const presetAmounts = ['10', '25', '50', '100'];
  
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link
            to="/browse"
            className="inline-flex items-center text-primary-700 hover:text-primary-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back to fundraisers
          </Link>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-64 sm:h-80 md:h-96 overflow-hidden">
                <img
                  src={fundraiser.imageUrl}
                  alt={fundraiser.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="p-6">
                <h1 className="text-3xl font-display font-bold text-gray-900 mb-4">
                  {fundraiser.title}
                </h1>
                
                <div className="flex items-center text-gray-500 mb-6">
                  <span className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    {new Date(fundraiser.createdAt).toLocaleDateString()}
                  </span>
                  <span className="mx-2">•</span>
                  <span>by {fundraiser.poster}</span>
                </div>
                
                <div className="mb-8">
                  <p className="text-gray-700 whitespace-pre-line">
                    {fundraiser.description}
                  </p>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <button className="inline-flex items-center text-gray-500 hover:text-primary-700 transition-colors">
                    <Share2 className="w-5 h-5 mr-1" />
                    Share
                  </button>
                  
                  <button className="inline-flex items-center text-gray-500 hover:text-error-600 transition-colors">
                    <Heart className="w-5 h-5 mr-1" />
                    Support
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <div className="mb-6">
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-gray-900">${fundraiser.raised.toLocaleString()}</span>
                  <span className="text-gray-500">Goal: ${fundraiser.goal.toLocaleString()}</span>
                </div>
                
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-success-500"
                    style={{ width: `${percentRaised}%` }}
                  ></div>
                </div>
                
                <p className="text-sm text-gray-500 mt-2">
                  {percentRaised.toFixed(0)}% of goal raised
                </p>
              </div>
              
              <form onSubmit={handleDonate}>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Donation Amount
                  </label>
                  
                  <div className="grid grid-cols-4 gap-2 mb-3">
                    {presetAmounts.map((amount) => (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => setDonationAmount(amount)}
                        className={`py-2 px-4 text-center rounded-md transition-colors ${
                          donationAmount === amount
                            ? 'bg-primary-700 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        ${amount}
                      </button>
                    ))}
                  </div>
                  
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <span className="text-gray-500">$</span>
                    </div>
                    <input
                      type="text"
                      value={donationAmount}
                      onChange={(e) => setDonationAmount(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                </div>
                
                {showSuccess ? (
                  <div className="p-3 bg-success-50 border border-success-200 text-success-700 rounded-md text-sm mb-4">
                    Thank you for your donation! Your support means a lot.
                  </div>
                ) : null}
                
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-3 px-4 bg-primary-700 text-white rounded-md hover:bg-primary-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors disabled:opacity-70"
                >
                  {isProcessing ? 'Processing...' : 'Donate Now'}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default FundraiserDetail;