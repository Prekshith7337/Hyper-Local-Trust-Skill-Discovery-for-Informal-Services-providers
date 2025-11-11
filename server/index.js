const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

const DATA_DIR = path.join(__dirname, '../data');
const PROVIDERS_FILE = path.join(DATA_DIR, 'providers.json');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const REVIEWS_FILE = path.join(DATA_DIR, 'reviews.json');
const REQUESTS_FILE = path.join(DATA_DIR, 'requests.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const initFile = (filePath, defaultData) => {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(defaultData, null, 2));
  }
};

initFile(PROVIDERS_FILE, []);
initFile(USERS_FILE, []);
initFile(REVIEWS_FILE, []);
initFile(REQUESTS_FILE, []);

const readData = (filePath) => {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (err) {
    return [];
  }
};

const writeData = (filePath, data) => {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

const calculateTrustScore = (provider, reviews) => {
  const providerReviews = reviews.filter(r => r.providerId === provider.id);
  
  if (providerReviews.length === 0) {
    return 50;
  }

  const avgRating = providerReviews.reduce((sum, r) => sum + r.rating, 0) / providerReviews.length;
  const ratingScore = (avgRating / 5) * 40;
  
  const reviewCountScore = Math.min(providerReviews.length * 2, 20);
  
  const completionScore = (provider.completionRate / 100) * 20;
  
  const experienceScore = Math.min(provider.experience * 2, 20);
  
  return Math.round(ratingScore + reviewCountScore + completionScore + experienceScore);
};

app.post('/api/register', (req, res) => {
  const users = readData(USERS_FILE);
  const providers = readData(PROVIDERS_FILE);
  
  const { userType, ...userData } = req.body;
  const newUser = {
    id: Date.now().toString(),
    ...userData,
    userType,
    createdAt: new Date().toISOString()
  };
  
  users.push(newUser);
  writeData(USERS_FILE, users);
  
  if (userType === 'provider') {
    const newProvider = {
      id: newUser.id,
      name: userData.name,
      email: userData.email,
      phone: userData.phone,
      location: userData.location,
      category: userData.category,
      skills: userData.skills,
      experience: parseInt(userData.experience) || 0,
      priceRange: userData.priceRange,
      description: userData.description,
      rating: 0,
      reviewCount: 0,
      completedJobs: 0,
      trustScore: 50,
      verified: false,
      responseTime: '< 2 hours',
      completionRate: 100,
      createdAt: new Date().toISOString()
    };
    
    providers.push(newProvider);
    writeData(PROVIDERS_FILE, providers);
  }
  
  res.json(newUser);
});

app.post('/api/login', (req, res) => {
  const users = readData(USERS_FILE);
  const { email, password } = req.body;
  
  const user = users.find(u => u.email === email && u.password === password);
  
  if (user) {
    res.json(user);
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

app.get('/api/providers', (req, res) => {
  const providers = readData(PROVIDERS_FILE);
  const reviews = readData(REVIEWS_FILE);
  
  const providersWithScores = providers.map(provider => ({
    ...provider,
    trustScore: calculateTrustScore(provider, reviews)
  }));
  
  res.json(providersWithScores);
});

app.get('/api/providers/:id', (req, res) => {
  const providers = readData(PROVIDERS_FILE);
  const reviews = readData(REVIEWS_FILE);
  const provider = providers.find(p => p.id === req.params.id);
  
  if (provider) {
    const trustScore = calculateTrustScore(provider, reviews);
    res.json({ ...provider, trustScore });
  } else {
    res.status(404).json({ error: 'Provider not found' });
  }
});

app.get('/api/reviews/:providerId', (req, res) => {
  const reviews = readData(REVIEWS_FILE);
  const providerReviews = reviews.filter(r => r.providerId === req.params.providerId);
  res.json(providerReviews);
});

app.post('/api/reviews', (req, res) => {
  const reviews = readData(REVIEWS_FILE);
  const providers = readData(PROVIDERS_FILE);
  
  const newReview = {
    id: Date.now().toString(),
    ...req.body,
    date: new Date().toISOString()
  };
  
  reviews.push(newReview);
  writeData(REVIEWS_FILE, reviews);
  
  const providerReviews = reviews.filter(r => r.providerId === req.body.providerId);
  const avgRating = providerReviews.reduce((sum, r) => sum + r.rating, 0) / providerReviews.length;
  
  const providerIndex = providers.findIndex(p => p.id === req.body.providerId);
  if (providerIndex !== -1) {
    providers[providerIndex].rating = avgRating;
    providers[providerIndex].reviewCount = providerReviews.length;
    writeData(PROVIDERS_FILE, providers);
  }
  
  res.json(newReview);
});

app.post('/api/requests', (req, res) => {
  const requests = readData(REQUESTS_FILE);
  const providers = readData(PROVIDERS_FILE);
  
  const provider = providers.find(p => p.id === req.body.providerId);
  
  const newRequest = {
    id: Date.now().toString(),
    ...req.body,
    providerName: provider ? provider.name : 'Unknown',
    preferredDate: req.body.date,
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  
  requests.push(newRequest);
  writeData(REQUESTS_FILE, requests);
  
  res.json(newRequest);
});

app.get('/api/requests/provider/:providerId', (req, res) => {
  const requests = readData(REQUESTS_FILE);
  const providerRequests = requests.filter(r => r.providerId === req.params.providerId);
  res.json(providerRequests);
});

app.get('/api/requests/customer/:customerId', (req, res) => {
  const requests = readData(REQUESTS_FILE);
  const customerRequests = requests.filter(r => r.customerId === req.params.customerId);
  res.json(customerRequests);
});

app.put('/api/requests/:id', (req, res) => {
  const requests = readData(REQUESTS_FILE);
  const providers = readData(PROVIDERS_FILE);
  
  const requestIndex = requests.findIndex(r => r.id === req.params.id);
  
  if (requestIndex !== -1) {
    requests[requestIndex] = {
      ...requests[requestIndex],
      ...req.body,
      updatedAt: new Date().toISOString()
    };
    
    if (req.body.status === 'completed') {
      const providerIndex = providers.findIndex(p => p.id === requests[requestIndex].providerId);
      if (providerIndex !== -1) {
        providers[providerIndex].completedJobs += 1;
        writeData(PROVIDERS_FILE, providers);
      }
    }
    
    writeData(REQUESTS_FILE, requests);
    res.json(requests[requestIndex]);
  } else {
    res.status(404).json({ error: 'Request not found' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
