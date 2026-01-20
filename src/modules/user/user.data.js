const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');

const users = [];

// helper to create a sample user (password: password123)
(async () => {
  const hash = await bcrypt.hash('password123', 10);
  users.push({ id: uuidv4(), name: 'Alice', email: 'alice@example.com', password: hash, createdAt: new Date().toISOString() });
})();

module.exports = users;
