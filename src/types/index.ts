export interface LineItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Receipt {
  id: string;
  merchant: string;
  date: string;
  total: number;
  tax: number;
  subtotal: number;
  imageUri: string;
  lineItems: LineItem[];
  createdAt: number;
}

export interface SplitCalculation {
  personIndex: number;
  amount: number;
  items: LineItem[];
}

export type RootStackParamList = {
  Home: undefined;
  Scan: undefined;
  ReceiptDetail: { receiptId: string };
  Split: { receiptId: string };
};