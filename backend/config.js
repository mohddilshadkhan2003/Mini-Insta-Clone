const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret) {
  throw new Error('JWT_SECRET is required. Copy .env.example to .env and set a private secret.');
}

module.exports = { jwtSecret };
