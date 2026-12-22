import { z } from 'zod';
import prisma from '../config/db.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const productSchema = z.object({ name: z.string().trim().min(2), description: z.string().min(5), price: z.coerce.number().positive(), stock: z.coerce.number().int().min(0), categoryId: z.string().uuid(), imageUrl: z.union([z.url(), z.literal('')]).optional() });
const include = { category: { select: { id: true, name: true } } };

export const listProducts = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(req.query.limit) || 12));
  const search = String(req.query.search || '').trim();
  const categoryId = req.query.categoryId;
  const where = { isActive: true, ...(search ? { name: { contains: search, mode: 'insensitive' } } : {}), ...(categoryId ? { categoryId } : {}) };
  const [products, total] = await Promise.all([
    prisma.product.findMany({ where, include, orderBy: { createdAt: 'desc' }, skip: (page - 1) * limit, take: limit }),
    prisma.product.count({ where }),
  ]);
  res.json({ products, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
});

export const getProduct = asyncHandler(async (req, res) => {
  const product = await prisma.product.findFirst({ where: { id: req.params.id, isActive: true }, include });
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json({ product });
});

export const createProduct = asyncHandler(async (req, res) => {
  const data = productSchema.parse(req.body);
  const product = await prisma.product.create({ data: { ...data, imageUrl: data.imageUrl || null }, include });
  res.status(201).json({ product });
});

export const updateProduct = asyncHandler(async (req, res) => {
  const data = productSchema.partial().parse(req.body);
  const product = await prisma.product.update({ where: { id: req.params.id }, data: { ...data, ...(data.imageUrl === '' ? { imageUrl: null } : {}) }, include });
  res.json({ product });
});

export const deleteProduct = asyncHandler(async (req, res) => {
  await prisma.product.update({ where: { id: req.params.id }, data: { isActive: false } });
  res.json({ message: 'Product deactivated' });
});

export const listCategories = asyncHandler(async (_req, res) => {
  const categories = await prisma.category.findMany({ orderBy: { name: 'asc' } });
  res.json({ categories });
});
