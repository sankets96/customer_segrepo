# Customer Segmentation & Tagging Tool

A full-stack web application for managing customer segmentation and tagging. Built with React, Node.js, GraphQL, and MongoDB.

## Features

### Customer Management
- Add new customers with name, email, phone, and address
- View all customers in a list with pagination support
- Search customers by name
- Filter customers by segment or tag
- Edit customer details
- Delete customers
- Assign customers to multiple segments and tags

### Segment Management
- Create segments with name and description
- View all segments in a list
- Edit segment details
- Delete segments

### Tag Management
- Create tags with name and color
- View all tags in a list
- Edit tag details
- Delete tags
- Color-coded tag display

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Apollo Client, React Router |
| Backend | Node.js, Express, Apollo Server |
| Database | MongoDB, Mongoose |
| Build Tools | Vite, TypeScript, tsx |

## Project Structure

```
project/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/    # UI components
│   │   │   ├── customer/  # Customer form & list
│   │   │   ├── segment/   # Segment form & list
│   │   │   └── tag/       # Tag form & list
│   │   ├── pages/         # Page components
│   │   ├── graphql/       # Apollo client & queries/mutations
│   │   ├── types/         # TypeScript types
│   │   ├── App.tsx        # Main app component
│   │   └── main.tsx       # Entry point
│   └── package.json
│
├── server/                 # Backend Node.js application
│   ├── src/
│   │   ├── config/        # Configuration files
│   │   │   ├── database.ts
│   │   │   ├── index.ts
│   │   │   └── prod.json
│   │   ├── modules/
│   │   │   ├── customer/  # Customer model & resolver
│   │   │   ├── segment/   # Segment model & resolver
│   │   │   └── tag/      # Tag model & resolver
│   │   ├── graphql/      # GraphQL types & resolvers
│   │   └── index.ts      # Server entry point
│   └── package.json
│
└── package.json           # Root workspace package
```

## Prerequisites

- **Node.js** v16+ (v18+ recommended)
- **MongoDB** v4.4+ (local or cloud instance)

## Installation

```bash
# Install all dependencies
npm install
```

## Configuration

Configuration is managed via `server/src/config/prod.json`:

```json
{
  "Database": {
    "URL": "mongodb://localhost:27017/customer-segmentation"
  },
  "App": {
    "PORT": 4000
  }
}
```

## Running the Application

### Development Mode (Both Client & Server)

```bash
npm run dev
```

This runs both frontend and backend concurrently:
- **Frontend:** http://localhost:3000
- **Backend:** http://localhost:4000/graphql

### Running Separately

**Backend only:**
```bash
npm run dev:server
```

**Frontend only:**
```bash
npm run dev:client
```

### Production Build

```bash
# Build frontend
npm run build
```

## API Endpoints

### GraphQL Endpoint
```
http://localhost:4000/graphql
```

### Queries

```graphql
# Get all customers with optional filters
query GetCustomers($search: String, $segmentId: ID, $tagId: ID) {
  customers(search: $search, segmentId: $segmentId, tagId: $tagId) {
    _id
    name
    email
    phone
    address
    segments { _id, name }
    tags { _id, name, color }
    createdAt
    updatedAt
  }
}

# Get single customer
query GetCustomer($id: ID!) {
  customer(id: $id) {
    _id
    name
    email
    phone
    address
    segments { _id, name }
    tags { _id, name, color }
    createdAt
    updatedAt
  }
}

# Get all segments
query GetSegments {
  segments {
    _id
    name
    description
    createdAt
    updatedAt
  }
}

# Get all tags
query GetTags {
  tags {
    _id
    name
    color
    createdAt
    updatedAt
  }
}
```

### Mutations

```graphql
# Create customer
mutation CreateCustomer($input: CustomerInput!) {
  createCustomer(input: $input) {
    _id
    name
    email
    phone
    address
    segments { _id, name }
    tags { _id, name, color }
    createdAt
    updatedAt
  }
}

# Update customer
mutation UpdateCustomer($id: ID!, $input: CustomerUpdateInput!) {
  updateCustomer(id: $id, input: $input) {
    _id
    name
    email
    phone
    address
    segments { _id, name }
    tags { _id, name, color }
    createdAt
    updatedAt
  }
}

# Delete customer
mutation DeleteCustomer($id: ID!) {
  deleteCustomer(id: $id)
}

# Create segment
mutation CreateSegment($input: SegmentInput!) {
  createSegment(input: $input) {
    _id
    name
    description
    createdAt
    updatedAt
  }
}

# Update segment
mutation UpdateSegment($id: ID!, $input: SegmentUpdateInput!) {
  updateSegment(id: $id, input: $input) {
    _id
    name
    description
    createdAt
    updatedAt
  }
}

# Delete segment
mutation DeleteSegment($id: ID!) {
  deleteSegment(id: $id)
}

# Create tag
mutation CreateTag($input: TagInput!) {
  createTag(input: $input) {
    _id
    name
    color
    createdAt
    updatedAt
  }
}

# Update tag
mutation UpdateTag($id: ID!, $input: TagUpdateInput!) {
  updateTag(id: $id, input: $input) {
    _id
    name
    color
    createdAt
    updatedAt
  }
}

# Delete tag
mutation DeleteTag($id: ID!) {
  deleteTag(id: $id)
}
```

### Input Types

```graphql
input CustomerInput {
  name: String!
  email: String!
  phone: String!
  address: String!
  segmentIds: [ID!]
  tagIds: [ID!]
}

input CustomerUpdateInput {
  name: String
  email: String
  phone: String
  address: String
  segmentIds: [ID!]
  tagIds: [ID!]
}

input SegmentInput {
  name: String!
  description: String!
}

input SegmentUpdateInput {
  name: String
  description: String
}

input TagInput {
  name: String!
  color: String!
}

input TagUpdateInput {
  name: String
  color: String
}
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Run both client and server |
| `npm run dev:server` | Run only backend server |
| `npm run dev:client` | Run only frontend client |
| `npm run build` | Build frontend for production |
| `npm run start` | Start production server |

## License

Private - For internal use only
Demo Link :
https://www.loom.com/share/07f47b39bedd40aa9b539e74c47a9dfd
