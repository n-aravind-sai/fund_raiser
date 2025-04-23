import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Fundraiser } from '../types';

interface FundraiserCardProps {
  fundraiser: Fundraiser;
}

const FundraiserCard: React.FC<FundraiserCardProps> = ({ fundraiser }) => {
  const percentRaised = Math.min((fundraiser.raised / fundraiser.goal) * 100, 100);
  
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
    >
      <div className="h-48 overflow-hidden">
        <img
          src={fundraiser.imageUrl}
          alt={fundraiser.title}
          className="w-full h-full object-cover transition-transform hover:scale-105 duration-500"
        />
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 truncate">
          {fundraiser.title}
        </h3>
        
        <p className="text-sm text-gray-500 mb-2">
          Poster: {fundraiser.poster}
        </p>
        
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {fundraiser.description}
        </p>
        
        <div className="mb-3">
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-success-500"
              style={{ width: `${percentRaised}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>${fundraiser.raised.toLocaleString()}</span>
            <span>Goal: ${fundraiser.goal.toLocaleString()}</span>
          </div>
        </div>
        
        <Link
          to={`/fundraiser/${fundraiser.id}`}
          className="block w-full py-2 px-4 bg-primary-700 text-white text-center rounded-md hover:bg-primary-800 transition-colors text-sm"
        >
          View more details
        </Link>
      </div>
    </motion.div>
  );
};

export default FundraiserCard;