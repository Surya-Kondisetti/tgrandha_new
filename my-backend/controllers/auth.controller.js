import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { OAuth2Client } from 'google-auth-library';
import User from '../models/user.model.js';

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
const JWT_SECRET = process.env.JWT_SECRET || 'fallback_secret_key';

export const register = async (req, res) => {
  const { fullName, email, mobileNumber, password } = req.body;
  if (!fullName || !email || !mobileNumber || !password) {
    return res.status(400).json({ message: 'All fields are required' });
  }
  try {
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: 'Email already registered' });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const user = new User({
      fullName,
      email,
      mobileNumber,
      passwordHash,
      position: 'RedHat Asia Pacific Head',
      profilePicture: '/profile.png',
      skills: ['HTML', 'CSS', 'Flutter'],
      rank: 257,
      stars: 4380,
      badges: 20
    });
    await user.save();
    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      JWT_SECRET,
      { expiresIn: '1h' }
    );
    res.json({
      token,
      email: user.email,
      fullName: user.fullName
    });
  } catch (err) {
    res.status(500).json({
      message: 'Login failed',
      error: err.message
    });
  }
};

export const dashboard = async (req, res) => {
  const user = await User.findOne({ email: req.user.email });
  res.json(user);
};
