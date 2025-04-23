import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, HandHelping, DollarSign, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuthStore } from '../store/authStore';

const Home: React.FC = () => {
  const { toggleModal, isAuthenticated } = useAuthStore();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-primary-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 leading-tight">
                Make a difference with your donation
              </h1>
              <p className="text-lg mb-8 text-primary-100">
                Join thousands of people supporting causes they care about. Create or donate to fundraisers that make real impact.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/browse"
                  className="py-3 px-6 bg-white text-primary-900 rounded-md font-medium hover:bg-gray-100 transition-colors"
                >
                  Browse Fundraisers
                </Link>
                {isAuthenticated ? (
                  <Link
                    to="/create"
                    className="py-3 px-6 bg-transparent border border-white text-white rounded-md font-medium hover:bg-white/10 transition-colors"
                  >
                    Start a Fundraiser
                  </Link>
                ) : (
                  <button
                    onClick={() => toggleModal(true)}
                    className="py-3 px-6 bg-transparent border border-white text-white rounded-md font-medium hover:bg-white/10 transition-colors"
                  >
                    Start a Fundraiser
                  </button>
                )}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden md:block"
            >
              <img
                src="https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg"
                alt="People helping each other"
                className="rounded-lg shadow-xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Start making a difference today with these simple steps
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              whileHover={{ y: -8 }}
              className="bg-white p-6 rounded-lg shadow-md text-center"
            >
              <div className="w-16 h-16 bg-primary-100 rounded-full mx-auto flex items-center justify-center mb-4">
                <Users className="w-8 h-8 text-primary-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Create an Account</h3>
              <p className="text-gray-600">
                Sign up in just a few clicks and join our community of givers and receivers.
              </p>
            </motion.div>
            
            <motion.div
              whileHover={{ y: -8 }}
              className="bg-white p-6 rounded-lg shadow-md text-center"
            >
              <div className="w-16 h-16 bg-primary-100 rounded-full mx-auto flex items-center justify-center mb-4">
                <Heart className="w-8 h-8 text-primary-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Start a Fundraiser</h3>
              <p className="text-gray-600">
                Tell your story, set a goal, and share with your network to start collecting donations.
              </p>
            </motion.div>
            
            <motion.div
              whileHover={{ y: -8 }}
              className="bg-white p-6 rounded-lg shadow-md text-center"
            >
              <div className="w-16 h-16 bg-primary-100 rounded-full mx-auto flex items-center justify-center mb-4">
                <DollarSign className="w-8 h-8 text-primary-700" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Make an Impact</h3>
              <p className="text-gray-600">
                Watch your fundraiser grow and make a real difference in people's lives.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary-700 rounded-xl p-8 md:p-12 shadow-lg text-white">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-display font-bold mb-4">Ready to Make a Difference?</h2>
              <p className="text-lg text-primary-100 max-w-3xl mx-auto">
                Whether you want to help a cause or need support for your own, Helping Hands is here for you.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/browse"
                className="py-3 px-6 bg-white text-primary-900 rounded-md font-medium text-center hover:bg-gray-100 transition-colors"
              >
                Browse Fundraisers
              </Link>
              
              {isAuthenticated ? (
                <Link
                  to="/create"
                  className="py-3 px-6 bg-transparent border border-white text-white rounded-md font-medium text-center hover:bg-white/10 transition-colors"
                >
                  Start a Fundraiser
                </Link>
              ) : (
                <button
                  onClick={() => toggleModal(true)}
                  className="py-3 px-6 bg-transparent border border-white text-white rounded-md font-medium hover:bg-white/10 transition-colors"
                >
                  Start a Fundraiser
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;