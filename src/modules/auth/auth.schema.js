const { gql } = require('apollo-server-express');

module.exports = gql`
  type AuthPayload {
    token: String!
    user: User!
  }

  extend type Query {
    _empty: String
  }

  extend type Mutation {
    login(email: String!, password: String!): AuthPayload!
  }
`;
