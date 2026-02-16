import { Receipt, LineItem } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface ExtractedData {
  merchant: string;
  date: string;
  lineItems: LineItem[];
  tax: number;
  total: number;
}

export async function extractReceiptData(imageBase64: string): Promise<ExtractedData> {
  // Simulate AI processing delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Mock AI extraction - in production this would call an actual AI service
  const merchants = ["Restaurant", "Grocery Store", "Gas Station", "Coffee Shop", "Pharmacy"];
  const items = [
    { name: "Item A", price: 12.99 },
    { name: "Item B", price: 8.49 },
    { name: "Item C", price: 15.00 },
    { name: "Service Fee", price: 2.50 }
  ];
  
  const randomMerchant = merchants[Math.floor(Math.random() * merchants.length)];
  const today = new Date().toISOString().split('T')[0];
  
  const lineItems: LineItem[] = items.map(item => ({
    id: uuidv4(),
    name: item.name,
    price: item.price,
    quantity: 1
  }));
  
  const subtotal = lineItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;
  
  return {
    merchant: randomMerchant,
    date: today,
    lineItems,
    tax: parseFloat(tax.toFixed(2)),
    total: parseFloat(total.toFixed(2))
  };
}

export async function analyzeReceiptImage(imageUri: string): Promise<Partial<Receipt>> {
  // In a real implementation, this would:
  // 1. Upload the image to an AI service
  // 2. Process the response
  // 3. Return structured data
  
  // For demo purposes, we simulate the extraction
  const extracted = await extractReceiptData(imageUri);
  
  return {
    merchant: extracted.merchant,
    date: extracted.date,
    lineItems: extracted.lineItems,
    tax: extracted.tax,
    total: extracted.total,
    subtotal: extracted.total - extracted.tax,
    imageUri
  };
}