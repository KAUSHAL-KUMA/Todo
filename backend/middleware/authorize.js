import jwt from 'jsonwebtoken';
import User from '../model/user.model.js';

const JWT_SECRET = process.env.JWT_SECRET_KEY || process.env.JWT_SECRET;

const getTokenFromRequest = (req) => {
  if (req.cookies?.jwt) {
    return req.cookies.jwt;
  }

  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.split(' ')[1];
  }

  return null;
};

export const authenticate = async (req, res, next) => {
  const token = getTokenFromRequest(req);

  if (!token) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  try {
    if (!JWT_SECRET) {
      throw new Error('Missing JWT secret');
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password -__v');

    if (!user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    req.userId = user._id.toString();
    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: error.message });
  }
};