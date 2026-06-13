# Pizza Ordering App - Installation & Setup Guide

## Project Overview

This is a complete production-level MERN Stack Pizza Ordering Web Application with real-world features including custom pizza builder, real-time order tracking, admin dashboard, and payment integration.

## Prerequisites

Before you begin, ensure you have the following installed:

1. **Node.js** (v14.0.0 or higher) - [Download](https://nodejs.org/)
2. **npm** or **yarn** (comes with Node.js)
3. **Git** - [Download](https://git-scm.com/)
4. **MongoDB Atlas Account** - [Sign up](https://www.mongodb.com/cloud/atlas)
5. **Razorpay Account** (Test Mode) - [Sign up](https://razorpay.com/)
6. **Gmail Account** - For sending emails via Nodemailer

## Step 1: MongoDB Atlas Setup

### Create MongoDB Database

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account or login
3. Create a new project and cluster
4. Click "Connect"
5. Choose "Connect your application"
6. Copy the connection string
7. Replace `<password>` and `<username>` with your credentials

Your connection string will look like:
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/pizza-app?retryWrites=true&w=majority
```

## Step 2: Razorpay Setup

### Get Razorpay Credentials

1. Go to [Razorpay Dashboard](https://dashboard.razorpay.com/)
2. Sign up for a free account
3. Go to Settings → API Keys
4. Copy your **Key ID** and **Key Secret**
5. Make sure you're in Test Mode (not Live)

## Step 3: Gmail App Password Setup

### Generate App Password for Email Service

1. Go to your [Google Account](https://myaccount.google.com/)
2. Click on "Security" in the left sidebar
3. Enable "2-Step Verification" if not already enabled
4. Under "App passwords", select "Mail" and "Windows Computer"
5. Google will generate a 16-character password
6. Copy this password (this is your EMAIL_PASS)

## Step 4: Backend Setup

### Clone and Navigate to Backend

```bash
# Navigate to the pizza directory
cd pizza/server

# Install dependencies
npm install
```

### Create .env File

Create a `.env` file in the `server` directory:

```bash
# Copy from example
cp .env.example .env
```

### Edit .env File

Open `.env` and fill in your credentials:

```env
# MongoDB
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/pizza-app?retryWrites=true&w=majority

# JWT
JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_random
JWT_EXPIRE=7d

# Email Configuration
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_16_character_app_password

# Razorpay (Test Mode)
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

# Server Configuration
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173

# Admin
ADMIN_EMAIL=admin@pizzaapp.com
```

### Start Backend Server

```bash
# Development mode with auto-reload
npm run dev

# Or production mode
npm start
```

You should see:
```
Server running on port 5000
MongoDB Connected: cluster0.xxxxx.mongodb.net
```

## Step 5: Frontend Setup

### Navigate to Frontend

```bash
# In a new terminal window
cd pizza/client

# Install dependencies
npm install
```

### Vite Configuration

The frontend is already configured to use Vite with React. The configuration is in `vite.config.js`.

### Start Frontend Server

```bash
npm run dev
```

You should see:
```
VITE v4.x.x  ready in XXX ms

➜  Local:   http://localhost:5173/
```

## Step 6: Test the Application

### Access the Application

Open your browser and go to: `http://localhost:5173`

### Create Test Accounts

1. **User Registration**
   - Click "Register"
   - Fill in name, email, password, phone
   - You'll receive a verification email
   - Copy the token from the email and verify
   - Login with your credentials

2. **Admin Login**
   - The first user you create manually with role "ADMIN" in the database becomes admin
   - Or use the test admin approach below

### Test Payment (Razorpay)

Use these test card details:
- **Card Number**: 4111 1111 1111 1111
- **Expiry**: Any future date (e.g., 12/25)
- **CVV**: 123
- **OTP**: 123456

## Project Structure Verification

After setup, your directory should look like:

```
pizza/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── redux/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── server/
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   ├── services/
│   ├── config/
│   ├── utils/
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── README.md
```

## API Testing with Postman

### Import API Collection

1. Open Postman
2. Create a new request
3. Test endpoints like:

```
POST http://localhost:5000/api/auth/register
POST http://localhost:5000/api/auth/login
GET http://localhost:5000/api/health
```

## Common Issues & Solutions

### Issue: MongoDB Connection Error
**Solution:**
- Verify your MongoDB connection string
- Check if your IP is whitelisted in MongoDB Atlas
- Ensure credentials are correct

### Issue: Email Not Sending
**Solution:**
- Verify Gmail app password is correct
- Check "Less secure app access" is enabled (if not using app password)
- Ensure EMAIL_USER and EMAIL_PASS are set correctly
- Check internet connection

### Issue: Port 5000 Already in Use
**Solution:**
```bash
# Kill process on port 5000
# On Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# On Mac/Linux:
lsof -i :5000
kill -9 <PID>
```

### Issue: Frontend can't connect to backend
**Solution:**
- Verify backend is running on port 5000
- Check `vite.config.js` proxy settings
- Check CORS is enabled in server

### Issue: Razorpay payment not working
**Solution:**
- Verify you're using test mode credentials
- Use test card numbers from Razorpay docs
- Check network tab for errors
- Ensure RAZORPAY_KEY_ID is set correctly

## Database Initialization

### Seed Initial Data (Optional)

You can add initial inventory items manually through the admin panel or via API:

```bash
# Use Postman to POST to:
POST http://localhost:5000/api/inventory/add

# With body:
{
  "name": "Thin Crust",
  "image": "https://via.placeholder.com/150?text=Thin+Crust",
  "category": "BASE",
  "quantity": 100,
  "price": 150,
  "threshold": 10
}
```

## Development Workflow

### Frontend Development

```bash
cd client
npm run dev
# Open http://localhost:5173
```

### Backend Development

```bash
cd server
npm run dev
# Server runs on http://localhost:5000
```

### Build for Production

```bash
# Frontend
cd client
npm run build
# Creates dist/ folder

# Backend
# No build needed, run with npm start
```

## Features to Test

1. **Authentication**
   - ✅ Register new user
   - ✅ Email verification
   - ✅ Login/Logout
   - ✅ Forgot password
   - ✅ Admin login

2. **Pizza Builder**
   - ✅ Select base
   - ✅ Choose sauce
   - ✅ Pick cheese
   - ✅ Add vegetables (multiple)
   - ✅ Add meat (multiple)
   - ✅ Dynamic pricing

3. **Cart**
   - ✅ Add pizza to cart
   - ✅ Update quantity
   - ✅ Remove item
   - ✅ View total price

4. **Checkout**
   - ✅ Select delivery address
   - ✅ Review order
   - ✅ Razorpay payment

5. **Orders**
   - ✅ View order history
   - ✅ Track order status
   - ✅ Real-time updates

6. **Admin**
   - ✅ View dashboard
   - ✅ Manage orders
   - ✅ Update order status
   - ✅ View analytics

## Environment Variables Checklist

### Backend (.env)
- [ ] MONGODB_URI
- [ ] JWT_SECRET
- [ ] EMAIL_USER
- [ ] EMAIL_PASS
- [ ] RAZORPAY_KEY_ID
- [ ] RAZORPAY_KEY_SECRET
- [ ] PORT (5000)
- [ ] CLIENT_URL (http://localhost:5173)

### Frontend (.env)
- [ ] VITE_API_URL (http://localhost:5000)

## Troubleshooting Checklist

- [ ] Backend running on port 5000?
- [ ] Frontend running on port 5173?
- [ ] MongoDB connection working?
- [ ] Environment variables set correctly?
- [ ] Email credentials correct?
- [ ] Razorpay test credentials?
- [ ] Network requests working in browser DevTools?

## Next Steps

After successful setup:

1. **Customize** the UI with your own branding
2. **Add more pizza options** to the database
3. **Implement more payment methods** (Stripe, PayPal)
4. **Deploy to production** (Heroku, Vercel, AWS)
5. **Add analytics** to track user behavior
6. **Implement loyalty program**

## Support & Resources

- **MongoDB Docs**: https://docs.mongodb.com/
- **Razorpay Docs**: https://razorpay.com/docs/
- **Express.js Docs**: https://expressjs.com/
- **React Docs**: https://react.dev/
- **Tailwind CSS**: https://tailwindcss.com/

## License

MIT License - Free to use and modify

---

**Happy Building! 🍕**

For more help, check the main README.md file in the project root.
