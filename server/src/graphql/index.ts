import { typeDefs } from './types.js';
import { customerResolvers } from '../modules/customer/customer.resolver.js';
import { segmentResolvers } from '../modules/segment/segment.resolver.js';
import { tagResolvers } from '../modules/tag/tag.resolver.js';

export const resolvers = {
  Query: {
    ...customerResolvers.Query,
    ...segmentResolvers.Query,
    ...tagResolvers.Query,
  },
  Mutation: {
    ...customerResolvers.Mutation,
    ...segmentResolvers.Mutation,
    ...tagResolvers.Mutation,
  },
  Customer: customerResolvers.Customer,
};

export { typeDefs };