const jwt = require('jsonwebtoken');

function createToken(userId) {
  return jwt.sign({ sub: userId }, process.env.JWT_SECRET, { expiresIn: '15m' });
}

module.exports = { createToken };
// Access tokens stay short-lived. Longer sessions belong in refresh tokens.
