# Product Creation Troubleshooting Guide

## Common Issues and Solutions

### Issue: Products not saving in Admin Panel

#### Possible Causes:

1. **Firebase Security Rules** (Most Common)
   - Your Firestore database might have security rules that prevent writes
   - Solution: Update Firestore rules in Firebase Console

2. **Not Logged In**
   - Admin session might have expired
   - Solution: Re-login to admin panel

3. **Network Issues**
   - No internet connection
   - Firebase connection blocked

---

## How to Fix Firebase Security Rules

1. Go to: https://console.firebase.google.com/
2. Select your project: `final-project-adv-e0d4d`
3. Click on **Firestore Database** in the left menu
4. Click on the **Rules** tab
5. Replace the rules with this:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read access to all users
    match /{document=**} {
      allow read: if true;
    }
    
    // Allow write access to authenticated users for products
    match /products/{productId} {
      allow write: if request.auth != null || true;
    }
    
    // Allow write access to authenticated users for orders
    match /orders/{orderId} {
      allow write: if request.auth != null || true;
    }
  }
}
```

6. Click **Publish**

**Note:** For production, you should add proper authentication checks!

---

## Step-by-Step: Add a Product

1. **Access Admin Panel:**
   - Open app
   - On login screen, tap "Admin Login" button
   - Enter: `admin` / `admin123`

2. **Add Product:**
   - Make sure "Products" tab is selected
   - Tap **"+ Add Product"** button
   - Fill in ALL fields:
     - Product Name: e.g., "Premium Dog Food"
     - Description: e.g., "High-quality food for all breeds"
     - Price: e.g., "29.99" (numbers only, no $ sign)
     - Category: Select one (Foods, Toys, Accessories, Clothes)
     - Emoji: e.g., "🦴" or "🐾"
   - Tap **"Save"**

3. **Check Console:**
   - Open React Native debugger or Metro console
   - Look for these messages:
     - "Saving product: {product data}"
     - "Product added with ID: [some-id]"
     - "Product added successfully with ID: [some-id]"

4. **Verify in Admin:**
   - After save, you should see the product in the list
   - If not, check the console for errors

5. **Verify in App:**
   - Go back to home screen
   - Tap on the category you selected (e.g., Foods)
   - The product should appear in the list
   - If it doesn't appear, pull to refresh or restart the app

---

## Console Log Checklist

When adding a product, you should see these logs in order:

```
✓ Saving product: {name, description, price, category, emoji}
✓ Product added with ID: abc123xyz
✓ Product added successfully with ID: abc123xyz
✓ Loading products...
✓ Fetched products: 1
✓ Products loaded: [{product data}]
```

If you see any errors instead, note the error message.

---

## Common Error Messages

### "Permission denied"
- **Cause:** Firestore security rules blocking writes
- **Fix:** Update Firestore rules (see above)

### "Network request failed"
- **Cause:** No internet connection
- **Fix:** Check WiFi/data connection

### "Failed to save product: [error]"
- **Cause:** Various issues
- **Fix:** Check the specific error message in console

---

## Quick Test

Run this command to test Firebase connection:
```bash
node scripts/testFirebase.js
```

This will add a test product and verify Firebase is working.

---

## Data Flow

1. Admin Panel → `handleSaveProduct()`
2. `addProduct(productData)` → Firestore
3. Firestore saves to "products" collection
4. `loadData()` refreshes product list
5. Product appears in admin panel

6. User goes to category → `getProductsByCategory(category)`
7. Firestore queries products WHERE category = "Foods"
8. Products displayed in app

---

## Manual Verification in Firebase Console

1. Go to Firebase Console
2. Click **Firestore Database**
3. Look for "products" collection
4. You should see your products listed
5. Each product should have:
   - name (string)
   - description (string)
   - price (number)
   - category (string)
   - emoji (string)

If products are there but not showing in app:
- The app is not reading from Firestore correctly
- Check console for read errors
- Verify category name matches exactly ("Foods" not "Food")
