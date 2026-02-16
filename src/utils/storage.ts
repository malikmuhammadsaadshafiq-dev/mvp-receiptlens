import AsyncStorage from '@react-native-async-storage/async-storage';
import { Receipt, LineItem } from '../types';
import { v4 as uuidv4 } from 'uuid';

const RECEIPTS_KEY = '@receipts';

const demoReceipts: Receipt[] = [
  {
    id: uuidv4(),
    merchant: "Starbucks Coffee",
    date: "2024-01-15",
    total: 12.50,
    tax: 0.92,
    subtotal: 11.58,
    imageUri: "",
    createdAt: Date.now() - 86400000 * 2,
    lineItems: [
      { id: uuidv4(), name: "Grande Latte", price: 4.75, quantity: 1 },
      { id: uuidv4(), name: "Croissant", price: 3.25, quantity: 1 },
      { id: uuidv4(), name: "Iced Coffee", price: 3.58, quantity: 1 }
    ]
  },
  {
    id: uuidv4(),
    merchant: "Whole Foods Market",
    date: "2024-01-14",
    total: 85.20,
    tax: 2.10,
    subtotal: 83.10,
    imageUri: "",
    createdAt: Date.now() - 86400000 * 3,
    lineItems: [
      { id: uuidv4(), name: "Organic Bananas", price: 2.99, quantity: 1 },
      { id: uuidv4(), name: "Almond Milk", price: 4.49, quantity: 2 },
      { id: uuidv4(), name: "Sourdough Bread", price: 5.99, quantity: 1 },
      { id: uuidv4(), name: "Chicken Breast", price: 12.50, quantity: 1 },
      { id: uuidv4(), name: "Avocados", price: 6.00, quantity: 1 }
    ]
  },
  {
    id: uuidv4(),
    merchant: "Uber",
    date: "2024-01-13",
    total: 24.60,
    tax: 1.60,
    subtotal: 23.00,
    imageUri: "",
    createdAt: Date.now() - 86400000 * 4,
    lineItems: [
      { id: uuidv4(), name: "UberX Ride", price: 18.00, quantity: 1 },
      { id: uuidv4(), name: "Booking Fee", price: 3.00, quantity: 1 },
      { id: uuidv4(), name: "Tip", price: 2.00, quantity: 1 }
    ]
  },
  {
    id: uuidv4(),
    merchant: "Target",
    date: "2024-01-12",
    total: 45.99,
    tax: 3.99,
    subtotal: 42.00,
    imageUri: "",
    createdAt: Date.now() - 86400000 * 5,
    lineItems: [
      { id: uuidv4(), name: "Paper Towels", price: 12.99, quantity: 1 },
      { id: uuidv4(), name: "Dish Soap", price: 3.49, quantity: 2 },
      { id: uuidv4(), name: "Trash Bags", price: 8.99, quantity: 1 },
      { id: uuidv4(), name: "Laundry Detergent", price: 11.99, quantity: 1 }
    ]
  },
  {
    id: uuidv4(),
    merchant: "Chipotle",
    date: "2024-01-11",
    total: 18.75,
    tax: 1.25,
    subtotal: 17.50,
    imageUri: "",
    createdAt: Date.now() - 86400000 * 6,
    lineItems: [
      { id: uuidv4(), name: "Burrito Bowl", price: 9.25, quantity: 1 },
      { id: uuidv4(), name: "Guacamole", price: 2.50, quantity: 1 },
      { id: uuidv4(), name: "Chips & Salsa", price: 3.50, quantity: 1 },
      { id: uuidv4(), name: "Fountain Drink", price: 2.25, quantity: 1 }
    ]
  },
  {
    id: uuidv4(),
    merchant: "Shell Gas Station",
    date: "2024-01-10",
    total: 55.00,
    tax: 4.20,
    subtotal: 50.80,
    imageUri: "",
    createdAt: Date.now() - 86400000 * 7,
    lineItems: [
      { id: uuidv4(), name: "Premium Gasoline", price: 48.00, quantity: 1 },
      { id: uuidv4(), name: "Energy Drink", price: 2.80, quantity: 1 }
    ]
  },
  {
    id: uuidv4(),
    merchant: "CVS Pharmacy",
    date: "2024-01-09",
    total: 32.15,
    tax: 2.15,
    subtotal: 30.00,
    imageUri: "",
    createdAt: Date.now() - 86400000 * 8,
    lineItems: [
      { id: uuidv4(), name: "Toothpaste", price: 4.99, quantity: 1 },
      { id: uuidv4(), name: "Shampoo", price: 7.99, quantity: 1 },
      { id: uuidv4(), name: "Vitamins", price: 12.99, quantity: 1 },
      { id: uuidv4(), name: "Bandages", price: 4.03, quantity: 1 }
    ]
  },
  {
    id: uuidv4(),
    merchant: "Amazon Fresh",
    date: "2024-01-08",
    total: 120.40,
    tax: 5.40,
    subtotal: 115.00,
    imageUri: "",
    createdAt: Date.now() - 86400000 * 9,
    lineItems: [
      { id: uuidv4(), name: "Ground Coffee", price: 8.99, quantity: 1 },
      { id: uuidv4(), name: "Olive Oil", price: 12.99, quantity: 1 },
      { id: uuidv4(), name: "Pasta", price: 3.49, quantity: 3 },
      { id: uuidv4(), name: "Tomato Sauce", price: 2.99, quantity: 2 },
      { id: uuidv4(), name: "Ground Beef", price: 15.99, quantity: 1 },
      { id: uuidv4(), name: "Cheese", price: 5.99, quantity: 2 }
    ]
  },
  {
    id: uuidv4(),
    merchant: "Netflix",
    date: "2024-01-07",
    total: 15.99,
    tax: 1.20,
    subtotal: 14.79,
    imageUri: "",
    createdAt: Date.now() - 86400000 * 10,
    lineItems: [
      { id: uuidv4(), name: "Standard Plan", price: 14.79, quantity: 1 }
    ]
  },
  {
    id: uuidv4(),
    merchant: "Electric Company",
    date: "2024-01-06",
    total: 89.50,
    tax: 6.50,
    subtotal: 83.00,
    imageUri: "",
    createdAt: Date.now() - 86400000 * 11,
    lineItems: [
      { id: uuidv4(), name: "Electric Service", price: 78.00, quantity: 1 },
      { id: uuidv4(), name: "Delivery Fee", price: 5.00, quantity: 1 }
    ]
  }
];

export async function seedDemoData(): Promise<void> {
  try {
    const existing = await AsyncStorage.getItem(RECEIPTS_KEY);
    if (!existing) {
      await AsyncStorage.setItem(RECEIPTS_KEY, JSON.stringify(demoReceipts));
    }
  } catch (error) {
    console.error('Error seeding demo data:', error);
  }
}

export async function getReceipts(): Promise<Receipt[]> {
  try {
    const json = await AsyncStorage.getItem(RECEIPTS_KEY);
    return json ? JSON.parse(json) : [];
  } catch (error) {
    console.error('Error getting receipts:', error);
    return [];
  }
}

export async function saveReceipt(receipt: Receipt): Promise<void> {
  try {
    const receipts = await getReceipts();
    const existingIndex = receipts.findIndex(r => r.id === receipt.id);
    if (existingIndex >= 0) {
      receipts[existingIndex] = receipt;
    } else {
      receipts.unshift(receipt);
    }
    await AsyncStorage.setItem(RECEIPTS_KEY, JSON.stringify(receipts));
  } catch (error) {
    console.error('Error saving receipt:', error);
    throw error;
  }
}

export async function deleteReceipt(id: string): Promise<void> {
  try {
    const receipts = await getReceipts();
    const filtered = receipts.filter(r => r.id !== id);
    await AsyncStorage.setItem(RECEIPTS_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting receipt:', error);
    throw error;
  }
}

export async function getReceiptById(id: string): Promise<Receipt | null> {
  try {
    const receipts = await getReceipts();
    return receipts.find(r => r.id === id) || null;
  } catch (error) {
    console.error('Error getting receipt:', error);
    return null;
  }
}