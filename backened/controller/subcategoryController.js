const Subcategory = require('../model/subcategory');
const Category = require('../model/category');
const Product = require('../model/product');

const create = async (req, res) => {
  try {
    const { name, description, category } = req.body;
    const existingCategory = await Category.findById(category);
    if (!existingCategory) {
      return res.status(404).json({
        success: false,
        message: 'Category not found',
        data: null,
      });
    }
    const subcategory = await Subcategory.create({ name, description, category });
    res.status(201).json({
      success: true,
      message: 'Subcategory created',
      data: subcategory,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message, data: null });
  }
};

const getAll = async (req, res) => {
  try {
    const subcategories = await Subcategory.find(
      req.query.category ? { category: req.query.category } : {}
    ).populate('category');
    res.status(200).json({
      success: true,
      message: 'Subcategories fetched',
      data: subcategories,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message, data: null });
  }
};

const update = async (req, res) => {
  try {
    const { name, description, category } = req.body;
    const subcategory = await Subcategory.findById(req.params.id);
    if (!subcategory) {
      return res.status(404).json({
        success: false,
        message: 'Subcategory not found',
        data: null,
      });
    }

    if (category) {
      const existingCategory = await Category.findById(category);
      if (!existingCategory) {
        return res.status(404).json({
          success: false,
          message: 'Category not found',
          data: null,
        });
      }
      const hasProducts = await Product.exists({ subcategory: subcategory._id });
      if (subcategory.category.toString() !== category && hasProducts) {
        return res.status(400).json({
          success: false,
          message: 'Remove its products before changing category',
          data: null,
        });
      }
    }
    if (name !== undefined) subcategory.name = name;
    if (description !== undefined) subcategory.description = description;
    if (category !== undefined) subcategory.category = category;
    await subcategory.save();
    res.status(200).json({
      success: true,
      message: 'Subcategory updated',
      data: subcategory,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message, data: null });
  }
};

const remove = async (req, res) => {
  try {
    const hasProducts = await Product.exists({ subcategory: req.params.id });
    if (hasProducts) {
      return res.status(400).json({
        success: false,
        message: 'Delete its products first',
        data: null,
      });
    }
    const subcategory = await Subcategory.findByIdAndDelete(req.params.id);
    if (!subcategory) {
      return res.status(404).json({
        success: false,
        message: 'Subcategory not found',
        data: null,
      });
    }
    res.status(200).json({
      success: true,
      message: 'Subcategory deleted',
      data: subcategory,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message, data: null });
  }
};

module.exports = { create, getAll, update, remove };