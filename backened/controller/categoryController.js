
const Category = require('../model/category');
const Subcategory = require('../model/subcategory');

const create = async (req, res) => {
  try {
    const { name, description, image } = req.body;

    if (!name || !description || !image) {
      return res.status(400).json({
        success: false,
        message: 'Name, description, and image are required',
        data: null,
      });
    }

    const category = await Category.create({ name, description, image });

    res.status(201).json({
      success: true,
      message: 'Category created',
      data: category,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
      data: null,
    });
  }
};

const getAll = async (req, res) => {
  try {
    const categories = await Category.find();

    if (categories.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No categories found',
        data: null,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Categories fetched',
      data: categories,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
      data: null,
    });
  }
};

const getById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found',
        data: null,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Category fetched',
      data: category,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
      data: null,
    });
  }
};

const update = async (req, res) => {
  try {
    const { name, description, image } = req.body;

    const category = await Category.findByIdAndUpdate(
      req.params.id,
      { name, description, image },
      { new: true, runValidators: true }
    );

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found',
        data: null,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Category updated',
      data: category,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
      data: null,
    });
  }
};

const remove = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: 'Category not found',
        data: null,
      });
    }

    const hasSubcategories = await Subcategory.exists({
      category: category._id,
    });

    if (hasSubcategories) {
      return res.status(400).json({
        success: false,
        message: 'Delete its subcategories first',
        data: null,
      });
    }

    await category.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Category deleted',
      data: category,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
      data: null,
    });
  }
};

module.exports = { create, getAll, getById, update, remove };
