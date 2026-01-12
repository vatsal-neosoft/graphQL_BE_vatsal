require('dotenv').config();
const express = require('express');
const { ApolloServer } = require('apollo-server-express');

const typeDefs = require('./schema/typeDefs');
const resolvers = require('./schema/resolvers');
const authMiddleware = require('./utils/auth');

const connectDB = require('./config/db');

const { InMemoryLRUCache } = require('apollo-server-caching');

const app = express();

connectDB();

const server = new ApolloServer({
  typeDefs,
  resolvers,
  context: ({ req }) => authMiddleware({ req }),

  persistedQueries: {
    cache: new InMemoryLRUCache({
      maxSize: 1000,
      ttl: 300,
    }),
  },
});

async function startServer() {
  await server.start();
  server.applyMiddleware({ app });

  app.listen(4000, () =>
    console.log('🚀 Server running at http://localhost:4000/graphql')
  );
}

startServer();
