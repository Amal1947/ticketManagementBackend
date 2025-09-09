import { Request, Response } from 'express';
import User from '../models/User';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { log } from 'console';
import dotenv from 'dotenv';

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'secret';

export const register = async (req: Request, res: Response) => {
  try {
    const { name, email, password, role } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: 'Email already exists' });
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword, role });
    res.status(201).json({ user });
  } catch (err) {
    res.status(500).json({ message: 'Registration failed', error: err });
  }
};

export const login = async (req: Request, res: Response) => {
    console.log('Login request received',req.body);
    console.log('JWT_SECRET used for signing:', JWT_SECRET);
  try {
    const { email, password } = req.body;
    // Demo: allow hardcoded customer login
    console.log('Login attempt:', email, password);
    if (email === 'customer' && password === 'customer') {
      let user = await User.findOne({ email: 'customer' });
      if (!user) {
        const hashedPassword = await bcrypt.hash('customer', 10);
        user = await User.create({ name: 'Customer', email: 'customer', password: hashedPassword, role: 'customer' });
      }
      const token = jwt.sign({ id: String(user._id), role: user.role, name: user.name }, JWT_SECRET, { expiresIn: '1d' });
      return res.json({ token, user: { id: user._id, name: user.name, role: user.role, email: user.email } });
    }
    // Demo: allow hardcoded agent login
    if (email === 'agent' && password === 'agent') {
      let user = await User.findOne({ email: 'agent' });
      if (!user) {
        const hashedPassword = await bcrypt.hash('agent', 10);
        user = await User.create({ name: 'Agent', email: 'agent', password: hashedPassword, role: 'agent' });
      }
      const token = jwt.sign({ id: String(user._id), role: user.role, name: user.name }, JWT_SECRET, { expiresIn: '1d' });
      return res.json({ token, user: { id: user._id, name: user.name, role: user.role, email: user.email } });
    }
    // Demo: allow hardcoded admin login
    if (email === 'admin' && password === 'admin') {
      let user = await User.findOne({ email: 'admin' });
      if (!user) {
        const hashedPassword = await bcrypt.hash('admin', 10);
        user = await User.create({ name: 'Admin', email: 'admin', password: hashedPassword, role: 'admin' });
      }
      // Hardcode agentId for admin token
      const agentId = '64e8f8c2e4b7a2a1b2c3d4e5'; // Replace with a real agent ObjectId from your DB
      const token = jwt.sign({ id: String(user._id), role: user.role, name: user.name, agent: agentId }, JWT_SECRET, { expiresIn: '1d' });
      return res.json({ token, user: { id: user._id, name: user.name, role: user.role, email: user.email, agent: agentId } });
    }
    // Regular login flow
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: String(user._id), role: user.role, name: user.name }, JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ message: 'Login failed', error: err });
  }
};
