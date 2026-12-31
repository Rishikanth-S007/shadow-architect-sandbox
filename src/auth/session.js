const jwt = require('jsonwebtoken');

function createToken(userId) {
  return jwt.sign({ sub: userId }, process.env.JWT_SECRET, { expiresIn: '24h' });
}

module.exports = { createToken };
// Access tokens stay short-lived. Longer sessions belong in refresh tokens.
// test second commit
// test comment edit
// test phase8c comment
