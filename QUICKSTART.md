# Quick Start Guide - 5 Minutes Setup

## TL;DR - Fastest Way to Get Running

### 1. Backend Setup (2 minutes)

```bash
# Terminal 1
cd pizza/server
npm install
cp .env.example .env

# Edit .env with your credentials (MongoDB, Razorpay, Gmail)
# Then run:
npm run dev
```

Expected output:
```
Server running on port 5000
MongoDB Connected
```

### 2. Frontend Setup (2 minutes)

```bash
# Terminal 2
cd pizza/client
npm install
npm run dev
```

Expected output:
```
VITE ready at http://localhost:5173
```

### 3. Access & Test (1 minute)

```
Open: http://localhost:5173
Register → Verify Email → Build Pizza → Add to Cart → Checkout
```

## Environment Variables (Copy-Paste)

### .env (server)
```
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/pizza-app
JWT_SECRET=change_this_to_random_string_12345678
JWT_EXPIRE=7d
EMAIL_SERVICE=gmail
EMAIL_USER=your@gmail.com
EMAIL_PASS=your_16_char_app_password
RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_SECRET=your_key_secret
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
ADMIN_EMAIL=admin@pizzaapp.com
```

## Test Credentials

### Create User Account
1. Click Register
2. Fill: name, email, password
3. Check your email for verification token
4. Paste token on verify page
5. Login

### Test Payment
- Card: 4111 1111 1111 1111
- Date: 12/25
- CVV: 123
- OTP: 123456

## Key Features Working Out-of-Box

✅ User authentication with email verification
✅ Custom 5-step pizza builder
✅ Dynamic pricing
✅ Shopping cart
✅ Address management
✅ Razorpay payment integration
✅ Order tracking with real-time updates
✅ Admin dashboard with analytics
✅ Inventory management
✅ Low stock email alerts
✅ Fully responsive design

## Useful Commands

```bash
# Frontend
npm run build    # Production build
npm run lint     # Check code quality

# Backend
npm run dev      # Development with nodemon
npm start        # Production mode
```

## Common Errors & Quick Fixes

| Error | Solution |
|-------|----------|
| Port 5000 in use | `npm run dev -- --port 5001` |
| MongoDB error | Check connection string in .env |
| Email not sending | Verify Gmail app password |
| Razorpay error | Use test mode credentials |
| CORS error | Restart backend server |

## File Structure

```
pizza/
├── client/        (React frontend)
├── server/        (Node/Express backend)
├── README.md      (Full documentation)
└── SETUP_GUIDE.md (Detailed setup)
```

## Next Steps

1. **Customize**: Update pizza images, prices in components
2. **Deploy**: Push to GitHub, deploy to Heroku/Vercel
3. **Scale**: Add more features, integrate more payment methods
4. **Monitor**: Add logging, analytics, error tracking

## Need Help?

1. Check SETUP_GUIDE.md for detailed troubleshooting
2. Check README.md for complete feature list
3. Check browser console for errors
4. Check server terminal for API errors

---

**You're all set! Happy coding! 🚀**
