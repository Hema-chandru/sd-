const jwt = require('jsonwebtoken');
const SECRET_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MiwidXNlcm5hbWUiOiJoZW1hIiwiaWF0IjoxNzYzNTA1MDE2LCJleHAiOjE3NjM1MDg2MTZ9.kzsKZnsIfPqK550C2XYXr1oaxMnVcV81sLzvd-BKMy0';

function authenticateToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader)
    return res.status(401).json({ message: 'Access token missing' });

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.user = decoded; // attach user info to request
    next();
  } catch (err) {
    res.status(403).json({ message: 'Invalid or expired token' });
  }
}

module.exports = authenticateToken;
