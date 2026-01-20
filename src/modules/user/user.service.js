const users = require('./user.data');
const { v4: uuidv4 } = require('uuid');

const getAllUsers = () => users.map(u => ({...u, password: undefined}));
const getUserById = (id) => {
  const u = users.find(x => x.id === id);
  if (!u) return null;
  const { password, ...rest } = u;
  return rest;
};
const getUserByEmail = (email) => users.find(x => x.email === email);

const addUser = async (input) => {
  const { name, email, password } = input;
  const exists = users.find(u => u.email === email);
  if (exists) throw new Error('Email already in use');
  const newUser = { id: uuidv4(), name, email, password, createdAt: new Date().toISOString() };
  users.push(newUser);
  const { password: pw, ...rest } = newUser;
  return rest;
};

const updateUser = (id, input) => {
  const user = users.find(u => u.id === id);
  if (!user) throw new Error('User not found');
  if (input.name !== undefined) user.name = input.name;
  if (input.email !== undefined) user.email = input.email;
  const { password, ...rest } = user;
  return rest;
};

const deleteUser = (id) => {
  const index = users.findIndex(u => u.id === id);
  if (index === -1) return false;
  users.splice(index,1);
  return true;
};

module.exports = { getAllUsers, getUserById, getUserByEmail, addUser, updateUser, deleteUser };
