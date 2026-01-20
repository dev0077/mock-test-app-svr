const { mergeTypeDefs, mergeResolvers } = require('@graphql-tools/merge');
const { gql } = require('apollo-server-express');

// Import your modules
const userTypeDefs = require('./modules/user/user.schema');
const userResolvers = require('./modules/user/user.resolver');
const authTypeDefs = require('./modules/auth/auth.schema');
const authResolvers = require('./modules/auth/auth.resolver');
const examTypeDefs = require('./modules/exam/exam.schema');
const examResolvers = require('./modules/exam/exam.resolver');

// Base schema with Query and Mutation types
const baseTypeDefs = gql`
  type Query {
    _: Boolean
  }
  
  type Mutation {
    _: Boolean
  }
`;

// Merge all type definitions
const typeDefs = mergeTypeDefs([
  baseTypeDefs,
  authTypeDefs,
  userTypeDefs,
  examTypeDefs
]);

// Merge all resolvers
const resolvers = mergeResolvers([
  authResolvers,
  userResolvers,
  examResolvers
]);

module.exports = { typeDefs, resolvers };
