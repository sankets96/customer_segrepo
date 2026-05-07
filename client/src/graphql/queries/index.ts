import { gql } from '@apollo/client';

export const GET_CUSTOMERS = gql`
  query GetCustomers($search: String, $segmentId: ID, $tagId: ID) {
    customers(search: $search, segmentId: $segmentId, tagId: $tagId) {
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

export const GET_CUSTOMER = gql`
  query GetCustomer($id: ID!) {
    customer(id: $id) {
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

export const GET_SEGMENT_CUSTOMERS = gql`
  query GetSegmentCustomers($segmentId: ID!) {
    segmentCustomers(segmentId: $segmentId) {
      _id
      name
      email
      phone
      address {
        city
        state
        country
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

export const GET_SEGMENTS = gql`
  query GetSegments {
    segments {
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

export const GET_TAGS = gql`
  query GetTags {
    tags {
      _id
      name
      color
      createdAt
      updatedAt
    }
  }
`;