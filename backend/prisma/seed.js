import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

const categories = ['Electronics', 'Fashion', 'Home & Kitchen', 'Accessories'];
const products = [
  { name: 'Wireless Headphones', description: 'Comfortable wireless headphones with clear sound and long battery life.', price: 2499, stock: 30, category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800' },
  { name: 'Smart Watch', description: 'A smart watch for everyday activity tracking and notifications.', price: 3999, stock: 20, category: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800' },
  { name: 'Everyday Backpack', description: 'Durable backpack with a padded laptop compartment.', price: 1599, stock: 40, category: 'Accessories', imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800' },
  { name: 'Classic Sneakers', description: 'Versatile sneakers designed for daily comfort.', price: 2899, stock: 25, category: 'Fashion', imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800' },
  { name: 'Desk Lamp', description: 'Minimal LED desk lamp for workspaces and study tables.', price: 1199, stock: 18, category: 'Home & Kitchen', imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800' },
  { name: 'Ceramic Coffee Mug', description: 'A simple ceramic mug for your daily coffee or tea.', price: 399, stock: 60, category: 'Home & Kitchen', imageUrl: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800' }
];

try {
  for (const name of categories) await prisma.category.upsert({ where: { name }, update: {}, create: { name } });
  for (const item of products) {
    const category = await prisma.category.findUnique({ where: { name: item.category } });
    const existing = await prisma.product.findFirst({ where: { name: item.name } });
    if (!existing) await prisma.product.create({ data: { name: item.name, description: item.description, price: item.price, stock: item.stock, imageUrl: item.imageUrl, categoryId: category.id } });
  }
  console.log('Seed data inserted');
} finally { await prisma.$disconnect(); }
