# 🔐 Authentication System Setup Guide

## ✅ What Has Been Created

### Backend (Express + MongoDB)
Located in `/backend` folder:

1. **Models** (`/backend/models/User.js`)
   - User schema with username, email, password, fullName, mobileNumber, address
   - Password hashing with bcrypt
   - Password reset token generation
   - Email validation and mobile number validation (10 digits)

2. **Controllers** (`/backend/controllers/authController.js`)
   - `signup` - Create new user account
   - `login` - Authenticate user and return JWT token
   - `forgotPassword` - Generate password reset token
   - `resetPassword` - Reset password using token
   - `getMe` - Get current user info (protected route)

3. **Routes** (`/backend/routes/authRoutes.js`)
   - POST `/api/auth/signup`
   - POST `/api/auth/login`
   - POST `/api/auth/forgot-password`
   - POST `/api/auth/reset-password/:resetToken`
   - GET `/api/auth/me` (requires authentication)

4. **Middleware** (`/backend/middleware/auth.js`)
   - JWT token verification
   - Protects routes that require authentication

5. **Configuration**
   - MongoDB connection (`/backend/config/db.js`)
   - Express server setup (`/backend/server.js`)
   - Environment variables (`/backend/.env`)

### Frontend (Next.js 16)
Located in `/frontend/app` folder:

1. **Login Page** (`/frontend/app/login/page.tsx`)
   - Email and password fields
   - Password visibility toggle
   - Links to signup and forgot password
   - Stores JWT token in localStorage

2. **Signup Page** (`/frontend/app/signup/page.tsx`)
   - Complete registration form with all fields
   - Password confirmation
   - Address fields (optional)
   - Form validation
   - Mobile number validation (10 digits)

3. **Forgot Password** (`/frontend/app/forgot-password/page.tsx`)
   - Email input to request password reset
   - Shows reset link in development mode

4. **Reset Password** (`/frontend/app/reset-password/[token]/page.tsx`)
   - Dynamic route with token parameter
   - New password and confirmation
   - Auto-redirects to login after success

5. **Updated Navbar** (`/frontend/components/navbar.tsx`)
   - Login/Signup buttons when not authenticated
   - User dropdown menu when authenticated
   - Logout functionality
   - Mobile responsive auth menu

## 🚀 How to Run

### Step 1: Start MongoDB
Make sure MongoDB is running locally:
```bash
# MongoDB should be running on mongodb://localhost:27017
# The database name is 'flower'
```

### Step 2: Start Backend Server
```bash
cd backend
npm install  # If not already installed
npm run dev  # Starts on port 5000
```

You should see:
```
✅ MongoDB Connected Successfully
🚀 Server running on port 5000
```

### Step 3: Start Frontend
```bash
cd frontend
npm run dev  # Starts on port 3000 or 3001
```

## 📝 API Endpoints

### 1. Signup
```http
POST http://localhost:5000/api/auth/signup
Content-Type: application/json

{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123",
  "fullName": "John Doe",
  "mobileNumber": "9876543210",
  "address": {
    "street": "123 Main St",
    "city": "Mumbai",
    "state": "Maharashtra",
    "zipCode": "400001"
  }
}
```

### 2. Login
```http
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### 3. Forgot Password
```http
POST http://localhost:5000/api/auth/forgot-password
Content-Type: application/json

{
  "email": "john@example.com"
}
```

### 4. Reset Password
```http
POST http://localhost:5000/api/auth/reset-password/{resetToken}
Content-Type: application/json

{
  "password": "newpassword123"
}
```

### 5. Get Current User (Protected)
```http
GET http://localhost:5000/api/auth/me
Authorization: Bearer {your_jwt_token}
```

## 🔑 Environment Variables

### Backend (`.env` in `/backend`)
```env
MONGODB_URI=mongodb://localhost:27017/flower
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
PORT=5000
FRONTEND_URL=http://localhost:3000
```

### Frontend (`.env.local` in root and `/frontend`)
Already configured with MongoDB and JWT settings.

## 🧪 Testing the Flow

1. **Signup**: Go to `http://localhost:3000/signup`
   - Fill in all required fields
   - Password must be at least 6 characters
   - Mobile number must be exactly 10 digits
   - Click "Create Account"
   - You'll be redirected to home page and logged in

2. **Login**: Go to `http://localhost:3000/login`
   - Enter email and password
   - Click "Sign In"
   - You'll be redirected to home page

3. **Forgot Password**: Go to `http://localhost:3000/forgot-password`
   - Enter your email
   - In development mode, you'll see a reset link
   - Click the link to reset your password

4. **User Menu**: When logged in
   - Click on your username in the navbar
   - See your profile info
   - Click "Logout" to sign out

## 📦 Database Structure

### Users Collection
```javascript
{
  username: String (unique, required),
  email: String (unique, required, validated),
  password: String (hashed, required, min 6 chars),
  fullName: String (required),
  mobileNumber: String (required, 10 digits),
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String (default: 'India')
  },
  resetPasswordToken: String,
  resetPasswordExpire: Date,
  createdAt: Date,
  lastLogin: Date
}
```

## ✨ Features

- ✅ Secure password hashing with bcrypt
- ✅ JWT token-based authentication
- ✅ Password reset with expiring tokens
- ✅ Form validation on frontend and backend
- ✅ Responsive design for mobile and desktop
- ✅ User session management with localStorage
- ✅ Protected routes with middleware
- ✅ CORS enabled for frontend-backend communication

## 🔒 Security Notes

- Passwords are hashed using bcrypt before storing
- JWT tokens expire (configure in backend)
- Reset tokens expire after 10 minutes
- CORS is configured to only allow requests from frontend URL
- Always use HTTPS in production
- Change JWT_SECRET in production to a strong random string

## 🎯 Next Steps

1. Test all authentication flows
2. Add email service for password reset (currently shows link in UI)
3. Add user profile page
4. Integrate authentication with cart/checkout
5. Add protected routes for user-specific features
6. Consider adding social login (Google, Facebook)
7. Add email verification on signup

---

**All authentication pages are now fully functional!** 🎉

