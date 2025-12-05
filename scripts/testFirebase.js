// Quick test to add a sample product to Firebase
// Run this with: node scripts/testFirebase.js

import { initializeApp } from "firebase/app";
import { addDoc, collection, getDocs, getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDc4iNwAuR9M1FN5Mct3urCCUHGOPSEua4",
  authDomain: "final-project-adv-e0d4d.firebaseapp.com",
  databaseURL: "https://final-project-adv-e0d4d-default-rtdb.firebaseio.com",
  projectId: "final-project-adv-e0d4d",
  storageBucket: "final-project-adv-e0d4d.firebasestorage.app",
  messagingSenderId: "655997336292",
  appId: "1:655997336292:web:2c13db77875a53566c8af1",
  measurementId: "G-BB9KWRTMV4"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function testFirebase() {
  console.log('Testing Firebase connection...\n');

  try {
    // Test adding a product
    console.log('Adding test product...');
    const testProduct = {
      name: 'Test Dog Food',
      description: 'Premium quality dog food for testing',
      price: 25.99,
      category: 'Foods',
      emoji: '🦴'
    };

    const docRef = await addDoc(collection(db, "products"), testProduct);
    console.log('✓ Product added successfully with ID:', docRef.id);

    // Test reading products
    console.log('\nReading all products...');
    const snapshot = await getDocs(collection(db, "products"));
    console.log('✓ Found', snapshot.docs.length, 'products:');
    
    snapshot.docs.forEach((doc) => {
      const data = doc.data();
      console.log(`  - ${data.name} (${data.category}) - $${data.price}`);
    });

    console.log('\n✓ Firebase is working correctly!');
    process.exit(0);
  } catch (error) {
    console.error('✗ Error:', error);
    process.exit(1);
  }
}

testFirebase();
