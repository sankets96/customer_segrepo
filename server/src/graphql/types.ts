export const typeDefs = `#graphql
  type PurchaseItem {
    name: String!
    quantity: Int!
    price: Float!
  }

  type PurchaseHistory {
    amount: Float!
    date: String!
    items: [PurchaseItem!]!
  }

  type Address {
    city: String!
    state: String!
    country: String!
  }

  type Customer {
    _id: ID!
    name: String!
    email: String!
    phone: String!
    address: Address!
    purchaseHistory: [PurchaseHistory!]!
    segments: [Segment!]!
    tags: [Tag!]!
    createdAt: String!
    updatedAt: String!
  }

  type SegmentRule {
    field: String!
    operator: String!
    value: String!
  }

  type Segment {
    _id: ID!
    name: String!
    rules: [SegmentRule!]!
    createdAt: String!
    updatedAt: String!
  }

  type Tag {
    _id: ID!
    name: String!
    color: String!
    createdAt: String!
    updatedAt: String!
  }

  input PurchaseItemInput {
    name: String!
    quantity: Int!
    price: Float!
  }

  input PurchaseHistoryInput {
    amount: Float!
    date: String!
    items: [PurchaseItemInput!]!
  }

  input AddressInput {
    city: String!
    state: String!
    country: String!
  }

  input CustomerInput {
    name: String!
    email: String!
    phone: String!
    address: AddressInput!
    purchaseHistory: [PurchaseHistoryInput!]
    segmentIds: [ID!]
    tagIds: [ID!]
  }

  input CustomerUpdateInput {
    name: String
    email: String
    phone: String
    address: AddressInput
    purchaseHistory: [PurchaseHistoryInput!]
    segmentIds: [ID!]
    tagIds: [ID!]
  }

  input SegmentRuleInput {
    field: String!
    operator: String!
    value: String!
  }

  input SegmentInput {
    name: String!
    rules: [SegmentRuleInput!]
  }

  input SegmentUpdateInput {
    name: String
    rules: [SegmentRuleInput!]
  }

  input TagInput {
    name: String!
    color: String!
  }

  input TagUpdateInput {
    name: String
    color: String
  }

  type Query {
    customers(search: String, segmentId: ID, tagId: ID): [Customer!]!
    customer(id: ID!): Customer
    segmentCustomers(segmentId: ID!): [Customer!]!
    segments: [Segment!]!
    segment(id: ID!): Segment
    tags: [Tag!]!
    tag(id: ID!): Tag
  }

  type Mutation {
    createCustomer(input: CustomerInput!): Customer!
    updateCustomer(id: ID!, input: CustomerUpdateInput!): Customer!
    deleteCustomer(id: ID!): Boolean!

    createSegment(input: SegmentInput!): Segment!
    updateSegment(id: ID!, input: SegmentUpdateInput!): Segment!
    deleteSegment(id: ID!): Boolean!

    createTag(input: TagInput!): Tag!
    updateTag(id: ID!, input: TagUpdateInput!): Tag!
    deleteTag(id: ID!): Boolean!

    assignTagToCustomer(customerId: ID!, tagId: ID!): Customer!
    unassignTagFromCustomer(customerId: ID!, tagId: ID!): Customer!
  }
`;