import { z } from 'zod';
import prisma from '../config/db.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getCart = asyncHandler(async (req, res) => {
  const items = await prisma.cartItem.findMany({ where: { userId: req.user.id }, include: { product: { include: { category: true } } }, orderBy: { createdAt: 'asc' } });
  const total = items.reduce((sum, item) => sum + Number(item.product.price) * item.quantity, 0);
  res.json({ items, total: Number(total.toFixed(2)) });
});

export const addToCart = asyncHandler(async (req, res) => {
  const { productId, quantity } = z.object({ productId: z.string().uuid(), quantity: z.coerce.number().int().min(1).max(20).default(1) }).parse(req.body);
  const product = await prisma.product.findFirst({ where: { id: productId, isActive: true } });
  if (!product) return res.status(404).json({ message: 'Product not found' });
  const existing = await prisma.cartItem.findUnique({ where: { userId_productId: { userId: req.user.id, productId } } });
  const nextQuantity = (existing?.quantity || 0) + quantity;
  if (nextQuantity > product.stock) return res.status(400).json({ message: 'Requested quantity exceeds available stock' });
  const item = await prisma.cartItem.upsert({ where: { userId_productId: { userId: req.user.id, productId } }, update: { quantity: nextQuantity }, create: { userId: req.user.id, productId, quantity } });
  res.status(201).json({ item });
});

export const updateCartItem = asyncHandler(async (req, res) => {
  const { quantity } = z.object({ quantity: z.coerce.number().int().min(1).max(20) }).parse(req.body);
  const item = await prisma.cartItem.findFirst({ where: { id: req.params.itemId, userId: req.user.id }, include: { product: true } });
  if (!item) return res.status(404).json({ message: 'Cart item not found' });
  if (quantity > item.product.stock) return res.status(400).json({ message: 'Requested quantity exceeds available stock' });
  const updated = await prisma.cartItem.update({ where: { id: item.id }, data: { quantity } });
  res.json({ item: updated });
});

export const removeCartItem = asyncHandler(async (req, res) => {
  const result = await prisma.cartItem.deleteMany({ where: { id: req.params.itemId, userId: req.user.id } });
  if (!result.count) return res.status(404).json({ message: 'Cart item not found' });
  res.json({ message: 'Item removed from cart' });
});
