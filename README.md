# Bharat Bazaar Connect

An AI-powered platform for enhancing trust, skill verification, and visibility for informal service providers in Bengaluru.

## Features

- **Service Provider Profiles**: Comprehensive profiles with skills, experience, and pricing
- **Trust Score System**: AI-powered trust scores based on reviews, completion rates, and verified skills
- **Skill Verification**: Standardized skill validation through customer feedback and admin verification
- **Hyper-Local Discovery**: Location-based service provider search with smart filtering
- **Review & Rating System**: Customer reviews and ratings for transparency
- **Service Request Management**: Easy booking and request tracking
- **Dashboard**: Separate dashboards for service providers and customers

## Technology Stack

### Frontend
- React 18
- React Router for navigation
- Tailwind CSS for styling
- Responsive design for mobile and desktop

### Backend
- Node.js with Express.js
- RESTful API architecture
- JSON-based data storage (easily upgradeable to database)
- CORS enabled for cross-origin requests

## Installation & Setup

### Prerequisites
- Node.js 14+ installed
- npm or yarn package manager

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Start the backend server:
```bash
node index.js
```

The server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open in your browser at `http://localhost:3000`

## Usage

### For Customers

1. **Browse Services**: Visit the homepage and browse service providers by category
2. **Search & Filter**: Use the search and filter options to find providers by location, rating, and category
3. **View Profiles**: Click on a provider to see their detailed profile, skills, and reviews
4. **Request Service**: Submit a service request with your requirements
5. **Write Reviews**: After service completion, leave a review and rating

### For Service Providers

1. **Register**: Sign up as a service provider with your skills and experience
2. **Complete Profile**: Add detailed information about your services, pricing, and expertise
3. **Manage Requests**: View and respond to service requests from customers
4. **Build Trust**: Accumulate positive reviews to increase your trust score
5. **Track Performance**: Monitor your stats and performance in the dashboard

## Trust Score Algorithm

The trust score is calculated based on multiple factors:

- **Rating Score (40%)**: Average customer rating
- **Review Count (20%)**: Number of reviews received
- **Completion Rate (20%)**: Percentage of completed jobs
- **Experience (20%)**: Years of experience in the field

## API Endpoints

### Authentication
- `POST /api/register` - Register new user (customer or provider)
- `POST /api/login` - User login

### Providers
- `GET /api/providers` - Get all service providers
- `GET /api/providers/:id` - Get specific provider details

### Reviews
- `GET /api/reviews/:providerId` - Get reviews for a provider
- `POST /api/reviews` - Submit a new review

### Service Requests
- `POST /api/requests` - Create a new service request
- `GET /api/requests/provider/:providerId` - Get requests for a provider
- `GET /api/requests/customer/:customerId` - Get requests by a customer
- `PUT /api/requests/:id` - Update request status

## Data Structure

### Service Provider
```json
{
  "id": "unique-id",
  "name": "Provider Name",
  "email": "email@example.com",
  "phone": "+91 XXXXX XXXXX",
  "location": "Area in Bengaluru",
  "category": "Service Category",
  "skills": ["Skill 1", "Skill 2"],
  "experience": 5,
  "priceRange": "500-1500/hour",
  "description": "Service description",
  "rating": 4.5,
  "reviewCount": 20,
  "completedJobs": 100,
  "trustScore": 85,
  "verified": true,
  "responseTime": "< 2 hours",
  "completionRate": 95
}
```

## Future Enhancements

- Database integration (MongoDB/PostgreSQL)
- Real-time chat between customers and providers
- Payment gateway integration
- Advanced AI recommendations using machine learning
- Mobile app development
- Multi-language support (Kannada, Hindi, Tamil)
- Government ID verification
- Insurance and background checks
- Skill certification programs
- Analytics dashboard for insights

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Contact

For questions or support, please contact the development team.

---

**Empowering Bengaluru's Informal Service Providers with Trust, Verification & Visibility**
