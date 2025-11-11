import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

function ProviderProfile() {
  const { id } = useParams();
  const [provider, setProvider] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [requestData, setRequestData] = useState({ description: '', date: '' });
  const [reviewData, setReviewData] = useState({ rating: 5, comment: '' });

  useEffect(() => {
    fetch(`http://localhost:5000/api/providers/${id}`)
      .then(res => res.json())
      .then(data => setProvider(data))
      .catch(err => console.error('Error fetching provider:', err));

    fetch(`http://localhost:5000/api/reviews/${id}`)
      .then(res => res.json())
      .then(data => setReviews(data))
      .catch(err => console.error('Error fetching reviews:', err));
  }, [id]);

  const handleRequestSubmit = (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    
    fetch('http://localhost:5000/api/requests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        providerId: id,
        customerId: user.id,
        customerName: user.name,
        ...requestData
      })
    })
      .then(res => res.json())
      .then(() => {
        alert('Service request submitted successfully!');
        setShowRequestForm(false);
        setRequestData({ description: '', date: '' });
      })
      .catch(err => console.error('Error submitting request:', err));
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    
    fetch('http://localhost:5000/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        providerId: id,
        customerId: user.id,
        customerName: user.name,
        ...reviewData
      })
    })
      .then(res => res.json())
      .then((newReview) => {
        setReviews([newReview, ...reviews]);
        setShowReviewForm(false);
        setReviewData({ rating: 5, comment: '' });
        alert('Review submitted successfully!');
      })
      .catch(err => console.error('Error submitting review:', err));
  };

  if (!provider) {
    return <div className="max-w-7xl mx-auto px-4 py-12">Loading...</div>;
  }

  const getTrustBadge = (score) => {
    if (score >= 90) return { text: 'Excellent', color: 'bg-green-500' };
    if (score >= 75) return { text: 'Very Good', color: 'bg-blue-500' };
    if (score >= 60) return { text: 'Good', color: 'bg-yellow-500' };
    return { text: 'New', color: 'bg-gray-500' };
  };

  const trustBadge = getTrustBadge(provider.trustScore);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold mb-2">{provider.name}</h1>
              <p className="text-xl mb-4">{provider.category}</p>
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <span className="text-yellow-300 text-2xl mr-2">★</span>
                  <span className="text-2xl font-semibold">{provider.rating.toFixed(1)}</span>
                  <span className="ml-2">({provider.reviewCount} reviews)</span>
                </div>
                <span className={`${trustBadge.color} text-white px-4 py-2 rounded-full text-sm font-semibold`}>
                  Trust Score: {provider.trustScore}%
                </span>
              </div>
            </div>
            {provider.verified && (
              <div className="bg-white text-green-600 px-4 py-2 rounded-full font-semibold flex items-center">
                ✓ Verified Provider
              </div>
            )}
          </div>
        </div>

        <div className="p-8">
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h2>
              <div className="space-y-3">
                <div className="flex items-center text-gray-700">
                  <span className="mr-3">📍</span>
                  <span>{provider.location}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <span className="mr-3">📞</span>
                  <span>{provider.phone}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <span className="mr-3">✉️</span>
                  <span>{provider.email}</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <span className="mr-3">💰</span>
                  <span>₹{provider.priceRange}</span>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Skills & Expertise</h2>
              <div className="flex flex-wrap gap-2">
                {provider.skills.map((skill, idx) => (
                  <span key={idx} className="bg-blue-100 text-blue-800 px-3 py-2 rounded-lg font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">About</h2>
            <p className="text-gray-700 leading-relaxed">{provider.description}</p>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Experience & Stats</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg text-center">
                <div className="text-3xl font-bold text-blue-600">{provider.experience}</div>
                <div className="text-gray-600 text-sm">Years Experience</div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg text-center">
                <div className="text-3xl font-bold text-green-600">{provider.completedJobs}</div>
                <div className="text-gray-600 text-sm">Jobs Completed</div>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg text-center">
                <div className="text-3xl font-bold text-purple-600">{provider.responseTime}</div>
                <div className="text-gray-600 text-sm">Response Time</div>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg text-center">
                <div className="text-3xl font-bold text-yellow-600">{provider.completionRate}%</div>
                <div className="text-gray-600 text-sm">Completion Rate</div>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setShowRequestForm(!showRequestForm)}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg"
            >
              Request Service
            </button>
            <button
              onClick={() => setShowReviewForm(!showReviewForm)}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg"
            >
              Write a Review
            </button>
          </div>
        </div>
      </div>

      {showRequestForm && (
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Request Service</h2>
          <form onSubmit={handleRequestSubmit}>
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">Service Description</label>
              <textarea
                value={requestData.description}
                onChange={(e) => setRequestData({ ...requestData, description: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows="4"
                required
              />
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">Preferred Date</label>
              <input
                type="date"
                value={requestData.date}
                onChange={(e) => setRequestData({ ...requestData, date: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div className="flex gap-4">
              <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg">
                Submit Request
              </button>
              <button
                type="button"
                onClick={() => setShowRequestForm(false)}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold px-6 py-2 rounded-lg"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {showReviewForm && (
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Write a Review</h2>
          <form onSubmit={handleReviewSubmit}>
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">Rating</label>
              <select
                value={reviewData.rating}
                onChange={(e) => setReviewData({ ...reviewData, rating: Number(e.target.value) })}
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="5">5 - Excellent</option>
                <option value="4">4 - Very Good</option>
                <option value="3">3 - Good</option>
                <option value="2">2 - Fair</option>
                <option value="1">1 - Poor</option>
              </select>
            </div>
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">Comment</label>
              <textarea
                value={reviewData.comment}
                onChange={(e) => setReviewData({ ...reviewData, comment: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows="4"
                required
              />
            </div>
            <div className="flex gap-4">
              <button type="submit" className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg">
                Submit Review
              </button>
              <button
                type="button"
                onClick={() => setShowReviewForm(false)}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold px-6 py-2 rounded-lg"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Customer Reviews</h2>
        {reviews.length === 0 ? (
          <p className="text-gray-600">No reviews yet. Be the first to review!</p>
        ) : (
          <div className="space-y-6">
            {reviews.map((review) => (
              <div key={review.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-semibold text-gray-900">{review.customerName}</h4>
                    <div className="flex items-center mt-1">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className={i < review.rating ? 'text-yellow-500' : 'text-gray-300'}>
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="text-sm text-gray-500">{new Date(review.date).toLocaleDateString()}</span>
                </div>
                <p className="text-gray-700">{review.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProviderProfile;
