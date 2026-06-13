# Pizza Ordering Web Application

A complete production-level MERN Stack Pizza Ordering Web Application similar to commercial food ordering platforms.

## Features

### 🔐 Authentication & Authorization
- User registration with email verification
- JWT-based authentication
- Password hashing with bcryptjs
- Forgot password functionality
- Separate admin login with role-based access control
- Email verification using Nodemailer

### 👤 User Management
- Complete user profile management
- Address management (Add, Update, Delete, Set Default)
- Multiple delivery addresses support
- Email verification before login

### 🍕 Custom Pizza Builder
- Multi-step pizza customization (5 steps)
- Step 1: Pizza Base Selection (5 options)
- Step 2: Sauce Selection (5 options)
- Step 3: Cheese Selection (4 options)
- Step 4: Vegetable Toppings (7 options with multiple selection)
- Step 5: Meat Toppings (4 options with multiple selection)
- Dynamic price calculation
- Real-time total price updates

### 🛒 Shopping Cart
- Add/remove pizzas
- Quantity management
- Cart persistence
- Price calculation with delivery charges

### 💳 Payment Integration
- Razorpay Test Mode integration
- Secure payment processing
- Payment verification
- Order confirmation

### 📦 Order Management
- Order creation and tracking
- Real-time order status updates using Socket.io
- Order history
- Delivery address in orders
- Order analytics

### 📊 Admin Dashboard
- Dashboard with key metrics
- Total orders, revenue, users statistics
- Order management
- Order status updates with real-time notifications
- Inventory management
- Stock status monitoring

### 📦 Inventory Management
- Add, Edit, Delete inventory items
- Categorized inventory (Base, Sauce, Cheese, Vegetable, Meat)
- Stock tracking
- Low stock alerts

### 🔔 Low Stock Alerts
- Automated low stock email alerts using Node Cron
- Alert sent when stock < threshold
- Admin notification system

### 🔄 Real-Time Features
- Socket.io integration for real-time order tracking
- Instant order status updates
- Live notifications

### 📱 Responsive Design
- Mobile-first design approach
- Tailwind CSS for styling
- Smooth animations with Framer Motion
- Professional UI/UX

## Tech Stack

### Frontend
- **React.js** (Vite) - UI framework
- **React Router DOM** - Client-side routing
- **Redux Toolkit** - State management
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **Framer Motion** - Animations
- **React Icons** - Icon library
- **Recharts** - Data visualization
- **Socket.io Client** - Real-time communication
- **React Hot Toast** - Notifications

### Backend
- **Node.js** - Runtime
- **Express.js** - Server framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Nodemailer** - Email service
- **Razorpay** - Payment gateway
- **Socket.io** - Real-time communication
- **Node Cron** - Scheduled tasks

### Database
- **MongoDB Atlas** - Cloud database

## Project Structure

```
pizza-app/
├── client/                          # Frontend React application
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth/               # Authentication components
│   │   │   │   ├── Login.jsx
│   │   │   │   ├── Register.jsx
│   │   │   │   └── VerifyEmail.jsx
│   │   │   ├── Common/             # Shared components
│   │   │   │   ├── Navbar.jsx
│   │   │   │   ├── Footer.jsx
│   │   │   │   ├── ProtectedRoute.jsx
│   │   │   │   ├── AdminRoute.jsx
│   │   │   │   └── Loading.jsx
│   │   │   ├── Pizza/              # Pizza components
│   │   │   │   └── PizzaBuilder.jsx
│   │   │   ├── Cart/               # Cart components
│   │   │   │   └── CartPage.jsx
│   │   │   └── Admin/              # Admin components
│   │   ├── pages/                  # Page components
│   │   │   ├── HomePage.jsx
│   │   │   ├── UserProfile.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── redux/                  # Redux state management
│   │   │   ├── authSlice.js
│   │   │   ├── cartSlice.js
│   │   │   └── store.js
│   │   ├── services/               # API services
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   ├── userService.js
│   │   │   ├── orderService.js
│   │   │   └── inventoryService.js
│   │   ├── hooks/                  # Custom React hooks
│   │   ├── utils/                  # Utility functions
│   │   ├── App.jsx                 # Main app component
│   │   ├── main.jsx                # Entry point
│   │   └── index.css               # Global styles
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
└── server/                          # Backend Node.js application
    ├── controllers/                # Route controllers
    │   ├── authController.js
    │   ├── addressController.js
    │   ├── orderController.js
    │   └── inventoryController.js
    ├── routes/                     # API routes
    │   ├── authRoutes.js
    │   ├── userRoutes.js
    │   ├── orderRoutes.js
    │   └── inventoryRoutes.js
    ├── models/                     # Database models
    │   ├── User.js
    │   ├── Order.js
    │   └── Inventory.js
    ├── middleware/                 # Express middleware
    │   └── auth.js
    ├── services/                   # Business logic services
    │   └── emailService.js
    ├── config/                     # Configuration files
    │   └── db.js
    ├── utils/                      # Utility functions
    │   └── helpers.js
    ├── server.js                   # Main server file
    ├── package.json
    └── .env.example
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account
- Razorpay account (for test mode)
- Gmail account (for email service)

### Backend Setup

1. Navigate to server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your credentials:
```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
PORT=5000
CLIENT_URL=http://localhost:5173
ADMIN_EMAIL=admin@pizzaapp.com
```

5. Start the development server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Update `.env` file (already configured for localhost):
```
VITE_API_URL=http://localhost:5000
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## Database Schema

### User Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  role: String (USER/ADMIN),
  isEmailVerified: Boolean,
  emailVerificationToken: String,
  emailVerificationExpiry: Date,
  resetPasswordToken: String,
  resetPasswordExpiry: Date,
  addresses: [{
    fullName, phoneNumber, houseNo, street, area,
    city, state, country, pincode, landmark,
    addressType, isDefault
  }],
  createdAt: Date,
  updatedAt: Date
}
```

### Order Model
```javascript
{
  userId: ObjectId,
  items: [{
    pizzaName, image, base, sauce, cheese,
    veggies[], meat[], quantity, price
  }],
  deliveryAddress: { /* Address object */ },
  payment: {
    razorpayOrderId, razorpayPaymentId, status
  },
  totalAmount: Number,
  orderStatus: String,
  deliveryTime: Date,
  notes: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Inventory Model
```javascript
{
  name: String,
  image: String,
  category: String (BASE/SAUCE/CHEESE/VEGETABLE/MEAT),
  quantity: Number,
  price: Number,
  threshold: Number,
  lowStockAlertSent: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/verify-email` - Verify email
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password

### User
- `GET /api/user/profile` - Get user profile
- `GET /api/user/addresses` - Get all addresses
- `POST /api/user/addresses` - Add address
- `PUT /api/user/addresses/:id` - Update address
- `DELETE /api/user/addresses/:id` - Delete address
- `PATCH /api/user/addresses/:id/default` - Set default address

### Orders
- `POST /api/orders/create` - Create order
- `POST /api/orders/verify-payment` - Verify payment
- `GET /api/orders/my-orders` - Get user's orders
- `GET /api/orders/:id` - Get order details
- `PUT /api/orders/:id/status` - Update order status (Admin)
- `GET /api/orders` - Get all orders (Admin)
- `GET /api/orders/admin/analytics` - Get analytics (Admin)

### Inventory
- `GET /api/inventory` - Get all inventory
- `GET /api/inventory/category/:category` - Get items by category
- `GET /api/inventory/stock/status` - Get stock status
- `POST /api/inventory/add` - Add inventory item (Admin)
- `PUT /api/inventory/:id` - Update inventory item (Admin)
- `DELETE /api/inventory/:id` - Delete inventory item (Admin)
- `POST /api/inventory/check-low-stock` - Check and alert low stock (Admin)

## Key Features Implementation

### 1. Custom Pizza Builder
Users can customize pizzas by selecting:
- Base (5 options)
- Sauce (5 options)
- Cheese (4 options)
- Vegetables (7 options - multiple selection)
- Meat (4 options - multiple selection)

Prices are calculated dynamically based on selections.

### 2. Real-Time Order Tracking
Socket.io is used for:
- Real-time order status updates
- Instant notifications when admin changes order status
- Live order tracking on user dashboard

### 3. Email Verification
- Verification token generated on registration
- Email sent with verification link
- Token expires in 24 hours
- User cannot login until verified

### 4. Low Stock Management
- Node Cron job runs every 6 hours
- Automatically sends email alerts when stock < threshold
- Admin can manually check stock status

### 5. Razorpay Payment
- Test mode integration
- Secure payment processing
- Payment verification using Razorpay signature
- Automatic inventory deduction on successful payment

## Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database-name
JWT_SECRET=your-secret-key-here
JWT_EXPIRE=7d
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
RAZORPAY_KEY_ID=your-razorpay-key-id
RAZORPAY_KEY_SECRET=your-razorpay-secret
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
ADMIN_EMAIL=admin@pizzaapp.com
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000
```

## Testing the Application

### Test Credentials
**User Account:**
- Email: user@example.com
- Password: password123

**Admin Account:**
- Email: admin@example.com
- Password: password123

### Test Payment
Use Razorpay test credentials (available in dashboard)

## Future Enhancements

- 🗺️ Map integration for delivery tracking
- ⭐ Customer reviews and ratings
- 🎯 Loyalty program and coupons
- 📧 SMS notifications
- 🔔 Push notifications
- 🎨 Dark mode
- 🌍 Multi-language support
- 📱 Mobile app (React Native)
- 🚀 Payment gateway options (PayPal, Stripe)
- 📊 Advanced analytics and reporting

## Security Features

- ✅ JWT token-based authentication
- ✅ Password hashing with bcryptjs
- ✅ CORS configuration
- ✅ Input validation
- ✅ Role-based access control
- ✅ Secure payment integration
- ✅ Environment variables for sensitive data
- ✅ Error handling and logging

## Troubleshooting

### Backend won't start
- Check MongoDB connection string
- Verify PORT 5000 is not in use
- Check environment variables are set

### Frontend not connecting to backend
- Verify backend is running on port 5000
- Check VITE_API_URL in .env
- Check CORS settings in server

### Email not sending
- Verify Gmail app password is correct
- Enable "Less secure app access" if needed
- Check internet connection

### Payment not working
- Verify Razorpay credentials
- Check test mode is enabled
- Use test payment cards from Razorpay docs

## Contributing
Feel free to submit issues and enhancement requests!

## License
MIT License

## Support
For issues and questions, please create an issue in the repository.

---

Built with ❤️ using MERN Stack
