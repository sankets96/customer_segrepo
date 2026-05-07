import mongoose from 'mongoose';
import { Customer, ICustomer, IAddress } from './customer.model.js';
import { Segment } from '../segment/segment.model.js';
import { Tag } from '../tag/tag.model.js';

interface PurchaseItemInput {
  name: string;
  quantity: number;
  price: number;
}

interface PurchaseHistoryInput {
  amount: number;
  date: string;
  items: PurchaseItemInput[];
}

interface AddressInput {
  city: string;
  state: string;
  country: string;
}

interface CustomerInput {
  name: string;
  email: string;
  phone: string;
  address: AddressInput;
  purchaseHistory?: PurchaseHistoryInput[];
  segmentIds?: string[];
  tagIds?: string[];
}

interface CustomerUpdateInput {
  name?: string;
  email?: string;
  phone?: string;
  address?: AddressInput;
  purchaseHistory?: PurchaseHistoryInput[];
  segmentIds?: string[];
  tagIds?: string[];
}

function normalizeAddress(address: unknown): IAddress {
  if (!address) {
    return { city: '', state: '', country: '' };
  }
  if (typeof address === 'string') {
    return { city: address, state: '', country: '' };
  }
  if (typeof address === 'object') {
    const addr = address as IAddress;
    return {
      city: addr.city || '',
      state: addr.state || '',
      country: addr.country || '',
    };
  }
  return { city: '', state: '', country: '' };
}

export const customerResolvers = {
  Query: {
    customers: async (_: unknown, args: { search?: string; segmentId?: string; tagId?: string }) => {
      const { search, segmentId, tagId } = args;
      const filter: Record<string, unknown> = {};

      if (search) {
        filter.$or = [
          { name: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } },
        ];
      }

      if (segmentId) {
        filter.segments = segmentId;
      }

      if (tagId) {
        filter.tags = tagId;
      }

      return Customer.find(filter)
        .populate('segments')
        .populate('tags')
        .sort({ createdAt: -1 });
    },

    customer: async (_: unknown, { id }: { id: string }) => {
      return Customer.findById(id)
        .populate('segments')
        .populate('tags');
    },

    segmentCustomers: async (_: unknown, { segmentId }: { segmentId: string }) => {
      return Customer.find({ segments: segmentId })
        .populate('segments')
        .populate('tags')
        .sort({ createdAt: -1 });
    },
  },

  Mutation: {
    createCustomer: async (_: unknown, { input }: { input: CustomerInput }) => {
      const customer = new Customer({
        name: input.name,
        email: input.email,
        phone: input.phone,
        address: input.address,
        purchaseHistory: input.purchaseHistory?.map(p => ({
          amount: p.amount,
          date: new Date(p.date),
          items: p.items,
        })) || [],
        segments: input.segmentIds || [],
        tags: input.tagIds || [],
      });
      return customer.save();
    },

    updateCustomer: async (_: unknown, { id, input }: { id: string; input: CustomerUpdateInput }) => {
      const updateData: Partial<ICustomer> = {};

      if (input.name !== undefined) updateData.name = input.name;
      if (input.email !== undefined) updateData.email = input.email;
      if (input.phone !== undefined) updateData.phone = input.phone;
      if (input.address !== undefined) updateData.address = input.address;
      if (input.purchaseHistory !== undefined) {
        updateData.purchaseHistory = input.purchaseHistory.map(p => ({
          amount: p.amount,
          date: new Date(p.date),
          items: p.items,
        }));
      }
      if (input.segmentIds !== undefined) updateData.segments = input.segmentIds as unknown as mongoose.Types.ObjectId[];
      if (input.tagIds !== undefined) updateData.tags = input.tagIds as unknown as mongoose.Types.ObjectId[];

      return Customer.findByIdAndUpdate(id, updateData, { new: true })
        .populate('segments')
        .populate('tags');
    },

    deleteCustomer: async (_: unknown, { id }: { id: string }) => {
      const result = await Customer.findByIdAndDelete(id);
      return !!result;
    },

    assignTagToCustomer: async (_: unknown, { customerId, tagId }: { customerId: string; tagId: string }) => {
      return Customer.findByIdAndUpdate(
        customerId,
        { $addToSet: { tags: tagId } },
        { new: true }
      ).populate('segments').populate('tags');
    },

    unassignTagFromCustomer: async (_: unknown, { customerId, tagId }: { customerId: string; tagId: string }) => {
      return Customer.findByIdAndUpdate(
        customerId,
        { $pull: { tags: tagId } },
        { new: true }
      ).populate('segments').populate('tags');
    },
  },

  Customer: {
    address: (parent: ICustomer) => {
      return normalizeAddress(parent.address);
    },
    purchaseHistory: (parent: ICustomer) => {
      if (!parent.purchaseHistory) return [];
      return parent.purchaseHistory.map(p => ({
        amount: p.amount,
        date: p.date.toISOString(),
        items: p.items || [],
      }));
    },
    segments: async (parent: ICustomer) => {
      return Segment.find({ _id: { $in: parent.segments } });
    },
    tags: async (parent: ICustomer) => {
      return Tag.find({ _id: { $in: parent.tags } });
    },
  },
};