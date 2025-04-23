import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { motion } from 'framer-motion';

const AuthModal: React.FC = () => {
  const { isModalOpen, toggleModal, isLoginView, setLoginView, login, signup } = useAuthStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Clear form when switching between login and signup
    setName('');
    setEmail('');
    setPassword('');
    setError('');
  }, [isLoginView]);

  if (!isModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (isLoginView) {
        await login(email, password);
      } else {
        await signup(name, email, password);
      }
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTabChange = (isLogin: boolean) => {
    setError('');
    setLoginView(isLogin);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        className="relative bg-white rounded-lg shadow-lg w-full max-w-md mx-4 overflow-hidden"
      >
        <div className="flex justify-end p-2">
          <button
            onClick={() => toggleModal(false)}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 pb-6">
          <div className="flex mb-6">
            <button
              onClick={() => handleTabChange(true)}
              className={`flex-1 py-2 text-center font-medium ${
                isLoginView
                  ? 'text-primary-700 border-b-2 border-primary-700'
                  : 'text-gray-500 border-b border-gray-200 hover:text-gray-700'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => handleTabChange(false)}
              className={`flex-1 py-2 text-center font-medium ${
                !isLoginView
                  ? 'text-primary-700 border-b-2 border-primary-700'
                  : 'text-gray-500 border-b border-gray-200 hover:text-gray-700'
              }`}
            >
              Sign Up
            </button>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-error-50 text-error-700 rounded-md text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLoginView && (
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                  placeholder="Your name"
                  required={!isLoginView}
                />
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Your email"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder={isLoginView ? "Your password" : "At least 6 characters"}
                required
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-2 px-4 bg-primary-700 text-white rounded-md hover:bg-primary-800 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors disabled:opacity-70"
            >
              {isLoading ? 'Processing...' : isLoginView ? 'Login' : 'Sign Up'}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default AuthModal;