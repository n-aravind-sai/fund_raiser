import React from 'react';
import { Link } from 'react-router-dom';
import { useFundraiserStore } from '../store/fundraiserStore';
import { useAuthStore } from '../store/authStore';
import FundraiserCard from '../components/FundraiserCard';
import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';

const MyFundraisers: React.FC = () => {
  const { user, isAuthenticated, toggleModal } = useAuthStore();
  const { fundraisers } = useFundraiserStore();
  
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center bg-white p-8 rounded-lg shadow-md max-w-md w-full">
          <h2 className="text-2xl font-display font-bold text-gray-900 mb-4">Sign In Required</h2>
          <p className="text-gray-600 mb-6">
            Please sign in to view and manage your fundraisers.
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
  
  const userFundraisers = fundraisers.filter((f) => f.createdBy === user?.id);
  
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-display font-bold text-gray-900 mb-4"
          >
            VIEWING CREATED FUNDRAISERS!
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Manage and track the fundraisers you've created
          </motion.p>
        </div>
        
        <div className="mb-8">
          <Link
            to="/create"
            className="inline-flex items-center py-2 px-4 bg-primary-700 text-white rounded-md hover:bg-primary-800 transition-colors"
          >
            <Plus className="w-5 h-5 mr-2" />
            Create New Fundraiser
          </Link>
        </div>
        
        {userFundraisers.length === 0 ? (
          <div className="bg-white p-8 rounded-lg shadow-md text-center">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">You haven't created any fundraisers yet</h3>
            <p className="text-gray-600 mb-6">
              Start your first fundraiser and begin making a difference!
            </p>
            <Link
              to="/create"
              className="py-2 px-6 bg-primary-700 text-white rounded-md font-medium hover:bg-primary-800 transition-colors inline-flex items-center"
            >
              <Plus className="w-5 h-5 mr-2" />
              Create New Fundraiser
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {userFundraisers.map((fundraiser) => (
              <FundraiserCard key={fundraiser.id} fundraiser={fundraiser} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyFundraisers;