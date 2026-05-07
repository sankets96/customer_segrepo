export interface Address {
  city: string;
  state: string;
  country: string;
}

export interface PurchaseItem {
  name: string;
  quantity: number;
  price: number;
}

export interface PurchaseHistory {
  amount: number;
  date: string;
  items: PurchaseItem[];
}

export interface Customer {
  _id: string;
  name: string;
  email: string;
  phone: string;
  address: Address;
  purchaseHistory: PurchaseHistory[];
  segments: Segment[];
  tags: Tag[];
  createdAt: string;
  updatedAt: string;
}

export interface SegmentRule {
  field: string;
  operator: string;
  value: string;
}

export interface Segment {
  _id: string;
  name: string;
  rules: SegmentRule[];
  createdAt: string;
  updatedAt: string;
}

export interface Tag {
  _id: string;
  name: string;
  color: string;
  createdAt: string;
  updatedAt: string;
}

export interface CustomerInput {
  name: string;
  email: string;
  phone: string;
  address: Address;
  purchaseHistory?: PurchaseHistory[];
  segmentIds?: string[];
  tagIds?: string[];
}

export interface SegmentInput {
  name: string;
  rules: SegmentRule[];
}

export interface TagInput {
  name: string;
  color: string;
}