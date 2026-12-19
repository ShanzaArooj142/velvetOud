const mongoose = require('mongoose');

function validateFields(req, res, fields) {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return 'Send a JSON object in the request body';
  }

  for (const field of fields) {
    const value = req.body[field.name];
    if (value === undefined && req.method !== 'POST') continue;
    if (value === undefined && !field.required) continue;
    if (typeof value !== 'string' || (field.required && !value.trim())) {
      return `${field.name} must be ${field.required ? 'a non-empty string' : 'a string'}`;
    }
  }
}

exports.validateCategory = (req, res, next) => {
  const error = validateFields(req, res, [
    { name: 'name', required: true },
    { name: 'description', required: true },
    { name: 'image', required: true },
  ]);
  if (error) {
    return res.status(400).json({ success: false, message: error, data: null });
  }
  next();
};

exports.validateSubcategory = (req, res, next) => {
  const error = validateFields(req, res, [
    { name: 'name', required: true },
    { name: 'description', required: false },
    { name: 'category', required: true },
  ]);
  if (error) {
    return res.status(400).json({ success: false, message: error, data: null });
  }
  if (req.body.category !== undefined && !mongoose.isValidObjectId(req.body.category)) {
    return res.status(400).json({
      success: false,
      message: 'category must be a valid category ID',
      data: null,
    });
  }
  next();
};

exports.validateProduct = (req, res, next) => {
  const error = validateFields(req, res, [
    { name: 'name', required: true },
    { name: 'description', required: true },
    { name: 'image', required: true },
    { name: 'category', required: true },
    { name: 'subcategory', required: true },
  ]);
  if (error) {
    return res.status(400).json({ success: false, message: error, data: null });
  }

  for (const field of ['price', 'stock']) {
    const value = req.body[field];
    if (value === undefined && req.method !== 'POST') continue;
    if (
      typeof value !== 'number' ||
      !Number.isFinite(value) ||
      value < 0 ||
      (field === 'stock' && !Number.isInteger(value))
    ) {
      return res.status(400).json({
        success: false,
        message: `${field} must be a non-negative ${field === 'stock' ? 'whole number' : 'number'}`,
        data: null,
      });
    }
  }

  for (const field of ['category', 'subcategory']) {
    if (req.body[field] !== undefined && !mongoose.isValidObjectId(req.body[field])) {
      return res.status(400).json({
        success: false,
        message: `${field} must be a valid ID`,
        data: null,
      });
    }
  }
  next();
};