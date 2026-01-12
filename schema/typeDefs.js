const { gql } = require("apollo-server-express");

module.exports = gql`
  type User {
    id: ID!
    name: String!
    email: String!
    age: Int
  }

  type UserPage {
    users: [User]
    totalCount: Int
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  type Query {
    users(page: Int!, limit: Int!): UserPage
    user(id: ID!): User
  }

  type Mutation {
    addUser(name: String!, email: String!, age: Int): User
    updateUser(id: ID!, name: String!, email: String!, age: Int): User
    deleteUser(id: ID!): Boolean
    register(name: String!, email: String!, password: String!): AuthPayload
    login(email: String!, password: String!): AuthPayload
  }
`;
