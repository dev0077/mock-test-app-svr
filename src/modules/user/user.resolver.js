const UserService = require('./user.service');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'devsecret';

module.exports = {
  Query: {
    users: () => UserService.getAllUsers(),
    user: (_, { id }) => UserService.getUserById(id),
    me: (_, __, { token }) => {
      if (!token) return null;
      try {
        const payload = jwt.verify(token.replace('Bearer ','').trim(), JWT_SECRET);
        return UserService.getUserById(payload.id);
      } catch (e) {
        return null;
      }
    }
  },
  Mutation: {
    addUser: async (_, { input }) => {
      // hash handled in service or before - for simplicity expecting hashed already
      const bcrypt = require('bcryptjs');
      const hashed = await bcrypt.hash(input.password, 10);
      return UserService.addUser({ name: input.name, email: input.email, password: hashed });
    },
    updateUser: (_, { id, input }) => UserService.updateUser(id, input),
    deleteUser: (_, { id }) => UserService.deleteUser(id)
  }
};
