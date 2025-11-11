import React from 'react';
import { Link } from 'react-router-dom';

const categories = [
  { name: 'Electrician', icon: '⚡', color: 'bg-yellow-500' },
  { name: 'Plumber', icon: '🔧', color: 'bg-blue-500' },
  { name: 'Carpenter', icon: '🪚', color: 'bg-amber-600' },
  { name: 'Mechanic', icon: '🔩', color: 'bg-gray-600' },
  { name: 'Tutor', icon: '📚', color: 'bg-green-500' },
  { name: 'Caterer', icon: '🍽️', color: 'bg-orange-500' },
  { name: 'Cleaner', icon: '🧹', color: 'bg-purple-500' },
  { name: 'Painter', icon: '🎨', color: 'bg-pink-500' },
];

function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Welcome to Bharat Bazaar Connect
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Empowering Bengaluru's Informal Service Providers with Trust, Verification & Visibility
        </p>
        <Link
          to="/providers"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-lg text-lg shadow-lg transform transition hover:scale-105"
        >
          Find Service Providers
        </Link>
      </div>

      <div className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Browse by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link
              key={category.name}
              to={`/providers?category=${category.name}`}
              className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-xl transform transition hover:scale-105"
            >
              <div className={`${category.color} w-16 h-16 rounded-full flex items-center justify-center text-3xl mx-auto mb-4`}>
                {category.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900">{category.name}</h3>
            </Link>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <div className="text-4xl mb-4">🛡️</div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Trust Score System</h3>
          <p className="text-gray-600">
            AI-powered trust scores based on reviews, completion rates, and verified skills
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <div className="text-4xl mb-4">✓</div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Skill Verification</h3>
          <p className="text-gray-600">
            Standardized skill validation through customer feedback and admin verification
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <div className="text-4xl mb-4">📍</div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Hyper-Local Discovery</h3>
          <p className="text-gray-600">
            Find trusted service providers in your neighborhood with smart matching
          </p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg shadow-xl p-12 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Are you a Service Provider?</h2>
        <p className="text-xl mb-6">
          Join our platform to increase your visibility, build trust, and grow your business
        </p>
        <Link
          to="/register"
          className="inline-block bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8 py-4 rounded-lg text-lg shadow-lg transform transition hover:scale-105"
        >
          Register Now
        </Link>
      </div>
    </div>
  );
}

export default Home;
