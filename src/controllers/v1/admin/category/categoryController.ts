import { Category, CategoryItem } from '@/models';
import catchAsync from '@/utils/catchAsync';
import { Request, Response } from 'express';

export const createCategory = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    console.log(req.body);
    const { name, type } = req.body;
    const newCategory = new Category({ name, type });
    await newCategory.save();
    res.status(201).json({ message: 'Category created successfully', data: newCategory });
  }
);

export const getCategories = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const categories = await Category.find().populate('items');
    res.status(200).json({ data: categories });
  }
);

export const getCategoryById = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const category = await Category.findById(id).populate('items');
    if (!category) {
      res.status(404).json({ message: 'Category not found' });
      return;
    }
    res.status(200).json({ data: category });
  }
);

export const updateCategory = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const { name, type } = req.body;
    const updatedCategory = await Category.findByIdAndUpdate(id, { name, type }, { new: true });
    if (!updatedCategory) {
      res.status(404).json({ message: 'Category not found' });
      return;
    }
    res.status(200).json({ message: 'Category updated successfully', data: updatedCategory });
  }
);

export const deleteCategory = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const deletedCategory = await Category.findByIdAndDelete(id);
    if (!deletedCategory) {
      res.status(404).json({ message: 'Category not found' });
      return;
    }
    res.status(200).json({ message: 'Category deleted successfully' });
  }
);

export const addCategoryItem = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const { name, type, value } = req.body;
    const category = await Category.findById(id);
    if (!category) {
      res.status(404).json({ message: 'Category not found' });
      return;
    }
    const newCategoryItem = new CategoryItem({ name, type, value });
    await newCategoryItem.save();
    category.items.push(newCategoryItem._id);
    await category.save();
    res.status(201).json({ message: 'Item added to category successfully', data: category });
  }
);

export const getCategoryItems = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;
    const category = await Category.findById(id).populate('items');
    if (!category) {
      res.status(404).json({ message: 'Category not found' });
      return;
    }
    res.status(200).json({ data: category.items });
  }
);

export const getCategoryItemById = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const { itemId } = req.params;
    const item = await CategoryItem.findById(itemId);
    if (!item) {
      res.status(404).json({ message: 'Item not found' });
      return;
    }
    res.status(200).json({ data: item });
  }
);

export const updateCategoryItem = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const { itemId } = req.params;
    const { name, type, value } = req.body;
    const updatedItem = await CategoryItem.findByIdAndUpdate(itemId, { name, type, value }, { new: true });
    if (!updatedItem) {
      res.status(404).json({ message: 'Item not found' });
      return;
    }
    res.status(200).json({ message: 'Item updated successfully', data: updatedItem });
  }
);

export const deleteCategoryItem = catchAsync(
  async (req: Request, res: Response): Promise<void> => {
    const { id, itemId } = req.params;
    const category = await Category.findById(id);
    if (!category) {
      res.status(404).json({ message: 'Category not found' });
      return;
    }
    const itemIndex = category.items.findIndex((item) => item._id.toString() === itemId);
    if (itemIndex === -1) {
      res.status(404).json({ message: 'Item not found' });
      return;
    }
    category.items.splice(itemIndex, 1);
    await category.save();
    await CategoryItem.findByIdAndDelete(itemId);
    res.status(200).json({ message: 'Item deleted successfully' });
  }
);
