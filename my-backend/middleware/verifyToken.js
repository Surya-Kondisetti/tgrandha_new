import jwt from 'jsonwebtoken';

const verifyToken = (req, res, next) => {
  const header = req.headers.authorization;
  const token = header && header.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Access Denied. Token missing.' });
  try {
    const secret = process.env.JWT_SECRET;
    const verified = jwt.verify(token, secret);
    req.user = verified;
    next();
  } catch (err) {
    res.status(403).json({ message: 'Invalid Token' });
  }
};

export default verifyToken;
