import React from 'react';
import { useAuthStore } from '../store/authStore';
import FundraiserForm from '../components/FundraiserForm';

const CreateFundraiser: React.FC = () => {
  const { isAuthenticated, toggleModal } = useAuthStore();
  
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center bg-white p-8 rounded-lg shadow-md max-w-md w-full">
          <h2 className="text-2xl font-display font-bold text-gray-900 mb-4">Sign In Required</h2>
          <p className="text-gray-600 mb-6">
            Please sign in to create a new fundraiser.
          </p>
          <button
            onClick={() => toggleModal(true)}
            className="py-2 px-6 bg-primary-700 text-white rounded-md font-medium hover:bg-primary-800 transition-colors"
          >
            Sign In
          </button>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <FundraiserForm />
      </div>
    </div>
  );
};

export default CreateFundraiser;