# Barefoot Arthemis - Pet Shopping App 🐾

A complete e-commerce mobile application for pet supplies built with React Native, Expo, and Firebase.

## 🌟 Features

### Customer Features
- **User Authentication**: Login/Register with Firebase Auth
- **Product Browsing**: Browse products by category (Foods, Toys, Accessories, Clothes)
- **Shopping Cart**: Full cart management with add, remove, and quantity updates
- **Checkout**: Place orders with delivery information
- **User Profile**: View profile and logout
- **Toast Notifications**: Beautiful feedback throughout the app
- **Loading States**: Skeleton screens and pull-to-refresh
- **Stock Management**: See stock availability and low stock warnings

### Admin Features
- **Admin Dashboard**: Secure admin login (default: admin/admin123)
- **Product Management**: Add, edit, delete products with stock tracking
- **Category-Specific Add**: Quick add buttons for each category
- **Order Management**: View and update order status

## 🛠️ Tech Stack

- React Native + Expo (~54.0.27)
- TypeScript
- Firebase (Firestore + Authentication)
- expo-router (File-based routing)
- Context API (State management)
- react-native-toast-message

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- Expo Go app on your mobile device

### Setup Steps

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd barefoot-arthemis
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure Firebase**
   - Create a Firebase project at https://console.firebase.google.com
   - Enable Authentication (Email/Password)
   - Enable Firestore Database
   - Update `firebase.js` with your Firebase config

4. **Update Firestore Security Rules** (See FIREBASE_PERMISSIONS_FIX.md)

5. **Start the app**
```bash
npx expo start
```

## 🔐 Admin Access

- Login screen → "Admin Login" button
- Default credentials: `admin` / `admin123`

## 📖 Documentation

- `FIREBASE_PERMISSIONS_FIX.md` - Firebase setup guide
- `TESTING_GUIDE.md` - Testing instructions
- `TROUBLESHOOTING.md` - Common issues

## 🎨 Theme

Primary Color: Orange (#FF8C42)

---

Built with ❤️ for pet lovers
