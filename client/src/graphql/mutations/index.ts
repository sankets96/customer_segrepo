import { gql } from '@apollo/client';

export const CREATE_CUSTOMER = gql`
  mutation CreateCustomer($input: CustomerInput!) {
    createCustomer(input: $input) {
      _id
      name
      email
      phone
      address {
        city
        state
        country
      }
      purchaseHistory {
        amount
        date
        items {
          name
          quantity
          price
        }
      }
      segments {
        _id
        name
      }
      tags {
        _id
        name
        color
      }
      createdAt
      updatedAt
    }
  }
`;

export const UPDATE_CUSTOMER = gql`
  mutation UpdateCustomer($id: ID!, $input: CustomerUpdateInput!) {
    updateCustomer(id: $id, input: $input) {
      _id
      name
      email
      phone
      address {
        city
        state
        country
      }
      purchaseHistory {
        amount
        date
        items {
          name
          quantity
          price
        }
      }
      segments {
        _id
        name
      }
      tags {
        _id
        name
        color
      }
      createdAt
      updatedAt
    }
  }
`;

export const DELETE_CUSTOMER = gql`
  mutation DeleteCustomer($id: ID!) {
    deleteCustomer(id: $id)
  }
`;

export const CREATE_SEGMENT = gql`
  mutation CreateSegment($input: SegmentInput!) {
    createSegment(input: $input) {
      _id
      name
      rules {
        field
        operator
        value
      }
      createdAt
      updatedAt
    }
  }
`;

export const UPDATE_SEGMENT = gql`
  mutation UpdateSegment($id: ID!, $input: SegmentUpdateInput!) {
    updateSegment(id: $id, input: $input) {
      _id
      name
      rules {
        field
        operator
        value
      }
      createdAt
      updatedAt
    }
  }
`;

export const DELETE_SEGMENT = gql`
  mutation DeleteSegment($id: ID!) {
    deleteSegment(id: $id)
  }
`;

export const CREATE_TAG = gql`
  mutation CreateTag($input: TagInput!) {
    createTag(input: $input) {
      _id
      name
      color
      createdAt
      updatedAt
    }
  }
`;

export const UPDATE_TAG = gql`
  mutation UpdateTag($id: ID!, $input: TagUpdateInput!) {
    updateTag(id: $id, input: $input) {
      _id
      name
      color
      createdAt
      updatedAt
    }
  }
`;

export const DELETE_TAG = gql`
  mutation DeleteTag($id: ID!) {
    deleteTag(id: $id)
  }
`;

export const ASSIGN_TAG_TO_CUSTOMER = gql`
  mutation AssignTagToCustomer($customerId: ID!, $tagId: ID!) {
    assignTagToCustomer(customerId: $customerId, tagId: $tagId) {
      _id
      tags {
        _id
        name
        color
      }
    }
  }
`;

export const UNASSIGN_TAG_FROM_CUSTOMER = gql`
  mutation UnassignTagFromCustomer($customerId: ID!, $tagId: ID!) {
    unassignTagFromCustomer(customerId: $customerId, tagId: $tagId) {
      _id
      tags {
        _id
        name
        color
      }
    }
  }
`;