// Script to seed initial products to Firestore
import { addProduct } from '../services/productService.js';

const sampleProducts = [
  // Foods
  {
    name: 'Premium Dog Food',
    description: 'High-quality nutritious dog food for all breeds',
    price: 29.99,
    category: 'Foods',
    emoji: '🦴'
  },
  {
    name: 'Cat Treats',
    description: 'Delicious treats your cat will love',
    price: 8.99,
    category: 'Foods',
    emoji: '🐟'
  },
  {
    name: 'Pet Vitamins',
    description: 'Essential vitamins for pet health',
    price: 15.99,
    category: 'Foods',
    emoji: '💊'
  },
  
  // Toys
  {
    name: 'Chew Toy',
    description: 'Durable chew toy for active dogs',
    price: 12.99,
    category: 'Toys',
    emoji: '🦴'
  },
  {
    name: 'Cat Feather Wand',
    description: 'Interactive feather toy for cats',
    price: 6.99,
    category: 'Toys',
    emoji: '🪶'
  },
  {
    name: 'Squeaky Ball',
    description: 'Fun squeaky ball for fetch',
    price: 9.99,
    category: 'Toys',
    emoji: '🎾'
  },
  
  // Accessories
  {
    name: 'Leather Collar',
    description: 'Premium leather collar with name tag',
    price: 19.99,
    category: 'Accessories',
    emoji: '⭕'
  },
  {
    name: 'Pet Leash',
    description: 'Strong and comfortable walking leash',
    price: 14.99,
    category: 'Accessories',
    emoji: '🔗'
  },
  {
    name: 'Food Bowl Set',
    description: 'Stainless steel food and water bowls',
    price: 24.99,
    category: 'Accessories',
    emoji: '🥣'
  },
  
  // Clothes
  {
    name: 'Winter Sweater',
    description: 'Warm sweater for cold weather',
    price: 22.99,
    category: 'Clothes',
    emoji: '🧥'
  },
  {
    name: 'Rain Coat',
    description: 'Waterproof coat for rainy days',
    price: 18.99,
    category: 'Clothes',
    emoji: '☂️'
  },
  {
    name: 'Bandana Set',
    description: 'Stylish bandanas for your pet',
    price: 11.99,
    category: 'Clothes',
    emoji: '🎀'
  }
];

async function seedProducts() {
  console.log('Starting to seed products...');
  
  for (const product of sampleProducts) {
    try {
      const id = await addProduct(product);
      console.log(`✓ Added: ${product.name} (ID: ${id})`);
    } catch (error) {
      console.error(`✗ Failed to add ${product.name}:`, error.message);
    }
  }
  
  console.log('Seeding complete!');
}

// Run the seeding function
seedProducts().catch(console.error);
