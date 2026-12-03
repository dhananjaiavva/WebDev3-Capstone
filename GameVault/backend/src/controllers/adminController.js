import asyncHandler from 'express-async-handler';
import User from '../models/User.js';

export const listUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select('-password').sort({ createdAt: -1 });
  res.json({ success: true, data: users });
});

export const updateUserRole = asyncHandler(async (req, res) => {
  const { role } = req.body;
  if (!['gamer', 'admin'].includes(role)) return res.status(400).json({ success: false, message: 'Role must be gamer or admin' });
  if (String(req.user._id) === req.params.id && role !== 'admin') return res.status(400).json({ success: false, message: 'You cannot remove your own admin role' });
  const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true }).select('-password');
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });
  res.json({ success: true, data: user });
});
