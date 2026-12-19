const Product = require('../model/product');
const Category = require('../model/category');
const Subcategory = require('../model/subcategory');

const create = async (req, res) => {
  try {
    const { name, description, price, stock, image, category, subcategory } = req.body;
    const existingCategory = await Category.findById(category);
    if (!existingCategory) {
      return res.status(404).json({
        success: false,
        message: 'Category not found',
        data: null,
      });
    }
    const existingSubcategory = await Subcategory.findById(subcategory);
    if (!existingSubcategory) {
      return res.status(404).json({
        success: false,
        message: 'Subcategory not found',
        data: null,
      });
    }
    if (existingSubcategory.category.toString() !== category) {
      return res.status(400).json({
        success: false,
        message: 'Subcategory does not belong to this category',
        data: null,
      });
    }
    const product = await Product.create({
      name,
      description,
      price,
      stock,
      image,
      category,
      subcategory,
    });
    res.status(201).json({
      success: true,
      message: 'Product created',
      data: product,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message, data: null });
  }
};

const getAll = async (req, res) => {
  try {
    const products = await Product.find().populate('category').populate('subcategory');
    res.status(200).json({
      success: true,
      message: 'Products fetched',
      data: products,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message, data: null });
  }
};

const getById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('category')
      .populate('subcategory');
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
        data: null,
      });
    }
    res.status(200).json({
      success: true,
      message: 'Product fetched',
      data: product,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message, data: null });
  }
};

const update = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
        data: null,
      });
    }
    const { name, description, price, stock, image, category, subcategory } = req.body;
    if (category || subcategory) {
      const categoryId = category || product.category.toString();
      const subcategoryId = subcategory || product.subcategory.toString();
      const existingCategory = await Category.findById(categoryId);
      if (!existingCategory) {
        return res.status(404).json({
          success: false,
          message: 'Category not found',
          data: null,
        });
      }
      const existingSubcategory = await Subcategory.findById(subcategoryId);
      if (!existingSubcategory) {
        return res.status(404).json({
          success: false,
          message: 'Subcategory not found',
          data: null,
        });
      }
      if (existingSubcategory.category.toString() !== categoryId) {
        return res.status(400).json({
          success: false,
          message: 'Subcategory does not belong to this category',
          data: null,
        });
      }
    }
    if (name !== undefined) product.name = name;
    if (description !== undefined) product.description = description;
    if (price !== undefined) product.price = price;
    if (stock !== undefined) product.stock = stock;
    if (image !== undefined) product.image = image;
    if (category !== undefined) product.category = category;
    if (subcategory !== undefined) product.subcategory = subcategory;
    await product.save();
    res.status(200).json({
      success: true,
      message: 'Product updated',
      data: product,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message, data: null });
  }
};

const remove = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
        data: null,
      });
    }
    res.status(200).json({
      success: true,
      message: 'Product deleted',
      data: product,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message, data: null });
  }
};

module.exports = { create, getAll, getById, update, remove };