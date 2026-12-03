const crypto = require('crypto');

const users = [];

function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password, storedHash) {
  const [salt, key] = storedHash.split(':');
  if (!salt || !key) return false;
  const derivedKey = crypto.scryptSync(password, salt, 64);
  const keyBuffer = Buffer.from(key, 'hex');
  if (derivedKey.length !== keyBuffer.length) return false;
  return crypto.timingSafeEqual(derivedKey, keyBuffer);
}

// Pre-seeded demo user for quick local testing
users.push({
  id: 'usr_demo_1',
  name: 'Alex Morgan',
  email: 'demo@stridelab.com',
  phone: '+1 555 234 5678',
  passwordHash: hashPassword('Stride123'),
  createdAt: new Date().toISOString()
});

function findUserByEmail(email) {
  const normalized = String(email || '').trim().toLowerCase();
  return users.find((user) => user.email === normalized) || null;
}

function createUser({ name, email, phone, password }) {
  const normalizedEmail = String(email).trim().toLowerCase();
  const user = {
    id: `usr_${Date.now()}`,
    name: String(name).trim(),
    email: normalizedEmail,
    phone: String(phone).trim(),
    passwordHash: hashPassword(password),
    createdAt: new Date().toISOString()
  };
  users.push(user);
  return user;
}

module.exports = {
  findUserByEmail,
  createUser,
  verifyPassword
};
