import asyncHandler from 'express-async-handler';
import User from '../models/User.js';
import createToken from '../utils/token.js';

const safeUser = user => ({
  id: user._id, name: user.name, email: user.email, role: user.role,
  avatar: user.avatar, bio: user.bio
});

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ success: false, message: 'Name, email and password are required' });
  if (password.length < 8) return res.status(400).json({ success: false, message: 'Password must contain at least 8 characters' });
  if (await User.findOne({ email })) return res.status(409).json({ success: false, message: 'Email is already registered' });
  const user = await User.create({ name, email, password });
  res.status(201).json({ success: true, message: 'Account created', token: createToken(user._id), user: safeUser(user) });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password || ''))) return res.status(401).json({ success: false, message: 'Invalid email or password' });
  res.json({ success: true, message: 'Login successful', token: createToken(user._id), user: safeUser(user) });
});

export const me = asyncHandler(async (req, res) => res.json({ success: true, user: safeUser(req.user) }));

export const updateMe = asyncHandler(async (req, res) => {
  const { name, bio, avatar } = req.body;
  if (name !== undefined) req.user.name = name;
  if (bio !== undefined) req.user.bio = bio;
  if (avatar !== undefined) req.user.avatar = avatar;
  await req.user.save();
  res.json({ success: true, user: safeUser(req.user) });
});
