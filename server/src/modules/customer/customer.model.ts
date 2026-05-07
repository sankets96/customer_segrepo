import mongoose, { Schema, Document } from 'mongoose';

export interface IPurchaseItem {
  name: string;
  quantity: number;
  price: number;
}

export interface IPurchaseHistory {
  amount: number;
  date: Date;
  items: IPurchaseItem[];
}

export interface IAddress {
  city: string;
  state: string;
  country: string;
}

export interface ICustomer extends Document {
  name: string;
  email: string;
  phone: string;
  address: IAddress;
  purchaseHistory: IPurchaseHistory[];
  segments: mongoose.Types.ObjectId[];
  tags: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const PurchaseItemSchema = new Schema<IPurchaseItem>({
  name: { type: String, required: true },
  quantity: { type: Number, required: true, default: 1 },
  price: { type: Number, required: true },
}, { _id: false });

const PurchaseHistorySchema = new Schema<IPurchaseHistory>({
  amount: { type: Number, required: true },
  date: { type: Date, required: true },
  items: [PurchaseItemSchema],
}, { _id: false });

const AddressSchema = new Schema<IAddress>({
  city: { type: String, required: true },
  state: { type: String, required: true },
  country: { type: String, required: true },
}, { _id: false });

const CustomerSchema = new Schema<ICustomer>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    address: { type: AddressSchema, required: true },
    purchaseHistory: [PurchaseHistorySchema],
    segments: [{ type: Schema.Types.ObjectId, ref: 'Segment' }],
    tags: [{ type: Schema.Types.ObjectId, ref: 'Tag' }],
  },
  { timestamps: true }
);

export const Customer = mongoose.model<ICustomer>('Customer', CustomerSchema);