import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

function Providers() {
  const [searchParams] = useSearchParams();
  const [providers, setProviders] = useState([]);
  const [filteredProviders, setFilteredProviders] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [minRating, setMinRating] = useState(0);

  useEffect(() => {
    fetch('http://localhost:5000/api/providers')
      .then(res => res.json())
      .then(data => {
        setProviders(data);
        setFilteredProviders(data);
      })
      .catch(err => console.error('Error fetching providers:', err));
  }, []);

  useEffect(() => {
    let filtered = providers;

    if (searchTerm) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }

    if (selectedLocation) {
      filtered = filtered.filter(p => p.location.toLowerCase().includes(selectedLocation.toLowerCase()));
    }

    if (minRating > 0) {
      filtered = filtered.filter(p => p.rating >= minRating);
    }

    setFilteredProviders(filtered);
  }, [searchTerm, selectedCategory, selectedLocation, minRating, providers]);

  const categories = ['Electrician', 'Plumber', 'Carpenter', 'Mechanic', 'Tutor', 'Caterer', 'Cleaner', 'Painter'];

  const getTrustBadge = (score) => {
    if (score >= 90) return { text: 'Excellent', color: 'bg-green-500' };
    if (score >= 75) return { text: 'Very Good', color: 'bg-blue-500' };
    if (score >= 60) return { text: 'Good', color: 'bg-yellow-500' };
    return { text: 'New', color: 'bg-gray-500' };
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Find Service Providers</h1>

      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            placeholder="Search by name or skill..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Location (e.g., Koramangala)"
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={minRating}
            onChange={(e) => setMinRating(Number(e.target.value))}
            className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="0">All Ratings</option>
            <option value="4">4+ Stars</option>
            <option value="3">3+ Stars</option>
          </select>
        </div>
      </div>

      <div className="mb-4 text-gray-600">
        Found {filteredProviders.length} service provider{filteredProviders.length !== 1 ? 's' : ''}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProviders.map(provider => {
          const trustBadge = getTrustBadge(provider.trustScore);
          return (
            <Link
              key={provider.id}
              to={`/provider/${provider.id}`}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition overflow-hidden"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{provider.name}</h3>
                    <p className="text-gray-600">{provider.category}</p>
                  </div>
                  <span className={`${trustBadge.color} text-white text-xs px-3 py-1 rounded-full`}>
                    {trustBadge.text}
                  </span>
                </div>
                
                <div className="mb-4">
                  <div className="flex items-center mb-2">
                    <span className="text-yellow-500 mr-2">★</span>
                    <span className="font-semibold">{provider.rating.toFixed(1)}</span>
                    <span className="text-gray-500 ml-2">({provider.reviewCount} reviews)</span>
                  </div>
                  <div className="flex items-center text-gray-600 text-sm">
                    <span className="mr-2">📍</span>
                    <span>{provider.location}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-2">Skills:</p>
                  <div className="flex flex-wrap gap-2">
                    {provider.skills.slice(0, 3).map((skill, idx) => (
                      <span key={idx} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                        {skill}
                      </span>
                    ))}
                    {provider.skills.length > 3 && (
                      <span className="text-xs text-gray-500">+{provider.skills.length - 3} more</span>
                    )}
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                  <span className="text-sm text-gray-600">Trust Score: {provider.trustScore}%</span>
                  {provider.verified && (
                    <span className="text-green-600 text-sm flex items-center">
                      ✓ Verified
                    </span>
                  )}
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {filteredProviders.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No service providers found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}

export default Providers;
