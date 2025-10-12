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

const router = Router();

router.post('/', createCategory);
router.get('/', getCategories);
router.get('/:id', getCategoryById);
router.put('/:id', updateCategory);
router.delete('/:id', deleteCategory);

router.post('/:id/items', addCategoryItem);
router.get('/:id/items', getCategoryItems);
router.get('/:id/items/:itemId', getCategoryItemById);
router.put('/:id/items/:itemId', updateCategoryItem);
router.delete('/:id/items/:itemId', deleteCategoryItem);

export default router;
