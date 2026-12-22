import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import prisma from '../config/db.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const registerSchema = z.object({ name: z.string().trim().min(2).max(80), email: z.email(), password: z.string().min(8).max(100) });
const loginSchema = z.object({ email: z.email(), password: z.string().min(1) });
const makeToken = (user) => jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1d' });

export const register = asyncHandler(async (req, res) => {
  const data = registerSchema.parse(req.body);
  const email = data.email.toLowerCase();
  if (await prisma.user.findUnique({ where: { email } })) return res.status(409).json({ message: 'Email is already registered' });
  const passwordHash = await bcrypt.hash(data.password, 12);
  const user = await prisma.user.create({ data: { name: data.name, email, passwordHash }, select: { id: true, name: true, email: true, role: true } });
  res.status(201).json({ token: makeToken(user), user });
});

export const login = asyncHandler(async (req, res) => {
  const data = loginSchema.parse(req.body);
  const user = await prisma.user.findUnique({ where: { email: data.email.toLowerCase() } });
  if (!user || !(await bcrypt.compare(data.password, user.passwordHash))) return res.status(401).json({ message: 'Invalid email or password' });
  const safeUser = { id: user.id, name: user.name, email: user.email, role: user.role };
  res.json({ token: makeToken(user), user: safeUser });
});

export const me = asyncHandler(async (req, res) => res.json({ user: req.user }));
