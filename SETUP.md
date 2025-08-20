# Customer Segmentation Project - Setup Guide

This project is a full-stack customer segmentation application with machine learning capabilities. It consists of a Node.js backend API, Python ML scripts, and a React frontend.

## Project Structure

```
customer-segmentation/
├── customer-segmentation-backend/    # Node.js Express API
├── customer-segmentation-frontend/   # React frontend
├── python-ml/                       # Python ML scripts
└── dataset/                         # CSV data files
```

## Prerequisites

- **Node.js** (v16 or higher)
- **Python** (v3.8 or higher)
- **MongoDB** (v4.4 or higher)
- **npm** or **yarn**

## Backend Setup

### 1. Navigate to Backend Directory
```bash
cd customer-segmentation-backend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in the backend root:
```env
MONGO_URI=mongodb://localhost:27017/customer_segmentation
PORT=5000
JWT_SECRET=your_jwt_secret_key_here
```

### 4. Start MongoDB
Make sure MongoDB is running on your system:
```bash
# macOS (with Homebrew)
brew services start mongodb-community

# Linux
sudo systemctl start mongod

# Windows
net start MongoDB
```

### 5. Load Sample Data (Optional)
```bash
# Place your OnlineRetail.csv in the dataset/ folder
node scripts/load_dataset.js
```

### 6. Start Backend Server
```bash
# Development mode
npm run dev

# Production mode
npm start
```

The backend will run on `http://localhost:5000`

## Python ML Setup

### 1. Navigate to Python Directory
```bash
cd python-ml
```

### 2. Create Virtual Environment
```bash
python -m venv .venv

# Activate virtual environment
# macOS/Linux:
source .venv/bin/activate

# Windows:
.venv\Scripts\activate
```

### 3. Install Python Dependencies
```bash
pip install pandas numpy pymongo scikit-learn python-dotenv
```

### 4. Environment Configuration
Create a `.env` file in the python-ml directory:
```env
MONGO_URI=mongodb://localhost:27017/customer_segmentation
```

### 5. Run ML Scripts
```bash
# Load dataset into MongoDB
python load_dataset.py

# Run RFM analysis and segmentation
python analyze_and_segment.py
```

## Frontend Setup

### 1. Navigate to Frontend Directory
```bash
cd customer-segmentation-frontend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
Create a `.env` file in the frontend root:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 4. Start Frontend
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Database Setup

### MongoDB Collections
The application uses these collections:
- `users` - User authentication data
- `purchases` - Transaction data
- `segments` - Customer segmentation results
- `campaigns` - Marketing campaigns
- `transactions` - Raw transaction data

### Sample Data
Place your `OnlineRetail.csv` file in the `dataset/` directory and run the data loading scripts.

## Running the Complete Application

1. **Start MongoDB**
2. **Start Backend**: `cd customer-segmentation-backend && npm start`
3. **Run ML Scripts**: `cd python-ml && python analyze_and_segment.py`
4. **Start Frontend**: `cd customer-segmentation-frontend && npm start`

## API Endpoints

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/segments` - Get customer segments
- `GET /api/campaigns` - Get campaigns
- `GET /api/analytics` - Get analytics data
- `GET /api/purchases` - Get purchase data

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check MONGO_URI in .env files

2. **Port Already in Use**
   - Change PORT in backend .env file
   - Kill existing processes: `lsof -ti:5000 | xargs kill -9`

3. **Python Dependencies**
   - Ensure virtual environment is activated
   - Install missing packages: `pip install <package-name>`

4. **CORS Issues**
   - Verify frontend URL in backend CORS configuration
   - Check API_URL in frontend .env

### Development Mode

For development, use:
```bash
# Backend with auto-reload
npm install -g nodemon
nodemon server.js

# Frontend with hot reload
npm start
```

REST API