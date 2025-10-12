import { Router } from 'express';
import {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
  addCategoryItem,
  getCategoryItems,
  getCategoryItemById,
  updateCategoryItem,
  deleteCategoryItem,
} from '@/controllers/v1/admin/category/categoryController';
import { protect } from '@/middleware/auth';

const router = Router();

router.post('/', protect, createCategory);
router.get('/', protect, getCategories);
router.get('/:id', protect, getCategoryById);
router.put('/:id', protect, updateCategory);
router.delete('/:id', protect, deleteCategory);

router.post('/:id/items', addCategoryItem);
router.get('/:id/items', getCategoryItems);
router.get('/:id/items/:itemId', getCategoryItemById);
router.put('/:id/items/:itemId', updateCategoryItem);
router.delete('/:id/items/:itemId', deleteCategoryItem);

export default router;
