import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard({ user }) {
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (user.userType === 'provider') {
      fetch(`http://localhost:5000/api/requests/provider/${user.id}`)
        .then(res => res.json())
        .then(data => setRequests(data))
        .catch(err => console.error('Error fetching requests:', err));

      fetch(`http://localhost:5000/api/providers/${user.id}`)
        .then(res => res.json())
        .then(data => setStats(data))
        .catch(err => console.error('Error fetching stats:', err));
    } else {
      fetch(`http://localhost:5000/api/requests/customer/${user.id}`)
        .then(res => res.json())
        .then(data => setRequests(data))
        .catch(err => console.error('Error fetching requests:', err));
    }
  }, [user, navigate]);

  const updateRequestStatus = (requestId, status) => {
    fetch(`http://localhost:5000/api/requests/${requestId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    })
      .then(res => res.json())
      .then(updatedRequest => {
        setRequests(requests.map(r => r.id === requestId ? updatedRequest : r));
      })
      .catch(err => console.error('Error updating request:', err));
  };

  if (!user) {
    return null;
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'accepted': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">
        {user.userType === 'provider' ? 'Provider Dashboard' : 'My Service Requests'}
      </h1>

      {user.userType === 'provider' && stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-3xl font-bold text-blue-600 mb-2">{stats.trustScore}%</div>
            <div className="text-gray-600">Trust Score</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-3xl font-bold text-green-600 mb-2">{stats.rating.toFixed(1)}</div>
            <div className="text-gray-600">Average Rating</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-3xl font-bold text-purple-600 mb-2">{stats.completedJobs}</div>
            <div className="text-gray-600">Jobs Completed</div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-3xl font-bold text-orange-600 mb-2">{stats.reviewCount}</div>
            <div className="text-gray-600">Total Reviews</div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          {user.userType === 'provider' ? 'Service Requests' : 'My Requests'}
        </h2>

        {requests.length === 0 ? (
          <p className="text-gray-600">No requests yet.</p>
        ) : (
          <div className="space-y-4">
            {requests.map((request) => (
              <div key={request.id} className="border border-gray-200 rounded-lg p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {user.userType === 'provider' ? request.customerName : request.providerName}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Requested on {new Date(request.date).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(request.status)}`}>
                    {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                  </span>
                </div>

                <p className="text-gray-700 mb-4">{request.description}</p>

                <div className="text-sm text-gray-600 mb-4">
                  Preferred Date: {new Date(request.preferredDate).toLocaleDateString()}
                </div>

                {user.userType === 'provider' && request.status === 'pending' && (
                  <div className="flex gap-4">
                    <button
                      onClick={() => updateRequestStatus(request.id, 'accepted')}
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md font-semibold"
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => updateRequestStatus(request.id, 'rejected')}
                      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md font-semibold"
                    >
                      Reject
                    </button>
                  </div>
                )}

                {user.userType === 'provider' && request.status === 'accepted' && (
                  <button
                    onClick={() => updateRequestStatus(request.id, 'completed')}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-semibold"
                  >
                    Mark as Completed
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
