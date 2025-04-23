import React, { useState } from 'react';
import { useFundraiserStore } from '../store/fundraiserStore';
import { useAuthStore } from '../store/authStore';
import { useNavigate } from 'react-router-dom';

const FundraiserForm: React.FC = () => {
  const { createFundraiser } = useFundraiserStore();
  const { user } = useAuthStore();
  const navigate = useNavigate();
  
  const [title, setTitle] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState('');
  const [goal, setGoal] = useState('1000');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      setError('You must be logged in to create a fundraiser');
      return;
    }
    
    try {
      setIsLoading(true);
      setError('');
      
      await createFundraiser({
        title,
        imageUrl,
        description,
        goal: Number(goal),
        createdBy: user.id,
        poster: user.name,
      });
      
      navigate('/my-fundraisers');
    } catch (err) {
      setError('Failed to create fundraiser. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-display font-bold mb-6 text-gray-800">CREATE NEW FUNDRAISER</h2>
      
      {error && (
        <div className="mb-4 p-3 bg-error-50 text-error-700 rounded-md text-sm">
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
            Title
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            placeholder="Fundraiser title"
            required
          />
        </div>
        
        <div className="mb-4">
          <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-700 mb-1">
            Image url
          </label>
          <input
            id="imageUrl"
            type="url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            placeholder="Image url"
            required
          />
        </div>
        
        <div className="mb-4">
          <label htmlFor="goal" className="block text-sm font-medium text-gray-700 mb-1">
            Fundraising Goal ($)
          </label>
          <input
            id="goal"
            type="number"
            min="100"
            step="100"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            required
          />
        </div>
        
        <div className="mb-6">
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            placeholder="Description"
            required
          />
        </div>
        
        <button
          type="submit"
          disabled={isLoading}
          className="py-2 px-6 bg-primary-700 text-white rounded-md hover:bg-primary-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors disabled:opacity-70"
        >
          {isLoading ? 'Creating...' : 'Create'}
        </button>
      </form>
    </div>
  );
};

export default FundraiserForm;