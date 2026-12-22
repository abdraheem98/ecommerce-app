import { z } from 'zod';
import prisma from '../config/db.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const checkout = asyncHandler(async (req, res) => {
  const { shippingAddress } = z.object({ shippingAddress: z.string().trim().min(10).max(500) }).parse(req.body);
  const order = await prisma.$transaction(async (tx) => {
    const cart = await tx.cartItem.findMany({ where: { userId: req.user.id }, include: { product: true } });
    if (!cart.length) throw Object.assign(new Error('Your cart is empty'), { status: 400 });
    for (const item of cart) {
      if (!item.product.isActive || item.quantity > item.product.stock) throw Object.assign(new Error(`Insufficient stock for ${item.product.name}`), { status: 409 });
    }
    const totalAmount = cart.reduce((sum, item) => sum + Number(item.product.price) * item.quantity, 0);
    const created = await tx.order.create({ data: { userId: req.user.id, shippingAddress, totalAmount, items: { create: cart.map((item) => ({ productId: item.productId, quantity: item.quantity, unitPrice: item.product.price })) } }, include: { items: { include: { product: true } } } });
    for (const item of cart) await tx.product.update({ where: { id: item.productId }, data: { stock: { decrement: item.quantity } } });
    await tx.cartItem.deleteMany({ where: { userId: req.user.id } });
    return created;
  });
  res.status(201).json({ order });
});

export const listOrders = asyncHandler(async (req, res) => {
  const orders = await prisma.order.findMany({ where: { userId: req.user.id }, include: { items: { include: { product: true } } }, orderBy: { createdAt: 'desc' } });
  res.json({ orders });
});

export const getOrder = asyncHandler(async (req, res) => {
  const order = await prisma.order.findFirst({ where: { id: req.params.id, userId: req.user.id }, include: { items: { include: { product: true } } } });
  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json({ order });
});
