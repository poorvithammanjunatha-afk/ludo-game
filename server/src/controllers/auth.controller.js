import { User } from '../models/User.js';
import { PlayerStats } from '../models/PlayerStats.js';
import { signToken } from '../utils/jwt.js';

function formatUser(user) {
  return {
    id: user._id,
    username: user.username,
    email: user.email,
    avatar: user.avatar,
  };
}

export async function signup(req, res) {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      return res.status(409).json({ message: 'Username or email already exists' });
    }

    const user = await User.create({ username, email, password });
    await PlayerStats.create({ userId: user._id });

    const token = signToken({ id: user._id, username: user.username });

    res.status(201).json({
      message: 'Account created successfully',
      token,
      user: formatUser(user),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = signToken({ id: user._id, username: user.username });

    res.json({
      message: 'Login successful',
      token,
      user: formatUser(user),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function getProfile(req, res) {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const stats = await PlayerStats.findOne({ userId: user._id });

    res.json({
      user: formatUser(user),
      stats,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}
