import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const HomePage: React.FC = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="text-center py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        Welcome to Healthify
      </h1>
      <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
        Your comprehensive health and wellness tracking platform. Monitor your progress,
        set goals, and achieve a healthier lifestyle.
      </p>

      <div className="flex justify-center space-x-4">
        {isAuthenticated ? (
          <Link
            to="/items"
            className="bg-primary-600 text-white px-6 py-3 rounded-md text-lg font-medium hover:bg-primary-700 transition-colors"
          >
            View Items
          </Link>
        ) : (
          <>
            <Link
              to="/register"
              className="bg-primary-600 text-white px-6 py-3 rounded-md text-lg font-medium hover:bg-primary-700 transition-colors"
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="bg-white text-primary-600 px-6 py-3 rounded-md text-lg font-medium border border-primary-600 hover:bg-primary-50 transition-colors"
            >
              Sign In
            </Link>
          </>
        )}
      </div>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
        <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Track Progress</h3>
          <p className="text-gray-600">Monitor your health metrics and see your improvement over time.</p>
        </div>
        <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Set Goals</h3>
          <p className="text-gray-600">Define personal health goals and track your journey to achieving them.</p>
        </div>
        <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Stay Motivated</h3>
          <p className="text-gray-600">Get insights and recommendations to keep you on track.</p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;