import React, { useEffect } from 'react';
import { useFundraiserStore } from '../store/fundraiserStore';
import FundraiserCard from '../components/FundraiserCard';
import SearchBar from '../components/SearchBar';
import { motion } from 'framer-motion';

const Browse: React.FC = () => {
  const { fundraisers, loading, fetchFundraisers, searchTerm } = useFundraiserStore();
  
  useEffect(() => {
    fetchFundraisers();
  }, [fetchFundraisers]);

  const filteredFundraisers = searchTerm
    ? fundraisers.filter(
        (fundraiser) =>
          fundraiser.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          fundraiser.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : fundraisers;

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
            BROWSE FUNDRAISERS!
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Discover causes that matter and make a difference with your support
          </motion.p>
        </div>

        <div className="mb-8 max-w-md mx-auto">
          <SearchBar />
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-700"></div>
          </div>
        ) : filteredFundraisers.length === 0 ? (
          <div className="text-center py-16">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No fundraisers found</h3>
            <p className="text-gray-600">
              {searchTerm
                ? `No results matching "${searchTerm}"`
                : "There are no fundraisers available at the moment."}
            </p>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-display font-bold text-gray-800 mb-6">
              {filteredFundraisers.length} FUNDRAISERS
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredFundraisers.map((fundraiser) => (
                <FundraiserCard key={fundraiser.id} fundraiser={fundraiser} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Browse;