const jwt = require('jsonwebtoken');

const authMiddleware = ({ req }) => {
  const token = req.headers.authorization || '';

  if (!token) {
    return {};
  }

  try {
    const decoded = jwt.verify(
      token.replace('Bearer ', ''),
      process.env.JWT_SECRET
    );

    return { user: decoded };
  } catch (err) {
    console.log('Invalid token');
    return {};
  }
};

module.exports = authMiddleware;
