import express from 'express';
import cors from 'cors';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { config } from './config/index.js';
import { connectDatabase } from './config/database.js';
import { resolvers, typeDefs } from './graphql/index.js';
import customerRoutes from './modules/customer/customer.routes.js';
import segmentRoutes from './modules/segment/segment.routes.js';
import tagRoutes from './modules/tag/tag.routes.js';

async function startServer(): Promise<void> {
  const app = express();

  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  await server.start();

  app.use(cors({
    origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  }));
  app.use(express.json());

  // REST API routes
  app.use('/api/customers', customerRoutes);
  app.use('/api/segments', segmentRoutes);
  app.use('/api/tags', tagRoutes);

  // GraphQL endpoint
  app.use('/graphql', expressMiddleware(server, {
    context: async ({ req }) => ({ token: req.headers.token }),
  }));

  await connectDatabase();

  app.listen(config.port, () => {
    console.log(`Server ready at http://localhost:${config.port}`);
    console.log(`REST API: http://localhost:${config.port}/api`);
    console.log(`GraphQL: http://localhost:${config.port}/graphql`);
  });
}

startServer().catch(console.error);