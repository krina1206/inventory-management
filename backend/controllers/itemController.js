const Item = require('../models/Item');

// @desc    Get all items (with pagination and search)
// @route   GET /api/items
// @access  Public
const getItems = async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const search = req.query.search || '';

        const query = {
            isDeleted: false,
            $or: [
                { name: { $regex: search, $options: 'i' } },
                { category: { $regex: search, $options: 'i' } }
            ]
        };

        const total = await Item.countDocuments(query);
        const items = await Item.find(query)
            .skip((page - 1) * limit)
            .limit(limit)
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: items.length,
            total,
            page,
            totalPages: Math.ceil(total / limit),
            data: items
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single item
// @route   GET /api/items/:id
// @access  Public
const getItem = async (req, res, next) => {
    try {
        const item = await Item.findOne({ _id: req.params.id, isDeleted: false });

        if (!item) {
            return res.status(404).json({ success: false, message: 'Item not found' });
        }

        res.status(200).json({
            success: true,
            data: item
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Create new item
// @route   POST /api/items
// @access  Public
const createItem = async (req, res, next) => {
    try {
        const { name, category, quantity, price, description } = req.body;

        // Basic validation
        if (!name || !category || quantity === undefined || price === undefined) {
            return res.status(400).json({ success: false, message: 'Please provide all required fields' });
        }

        const item = await Item.create({
            name,
            category,
            quantity,
            price,
            description
        });

        res.status(201).json({
            success: true,
            data: item
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update item
// @route   PUT /api/items/:id
// @access  Public
const updateItem = async (req, res, next) => {
    try {
        let item = await Item.findOne({ _id: req.params.id, isDeleted: false });

        if (!item) {
            return res.status(404).json({ success: false, message: 'Item not found' });
        }

        item = await Item.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({
            success: true,
            data: item
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete item (Soft Delete)
// @route   DELETE /api/items/:id
// @access  Public
const deleteItem = async (req, res, next) => {
    try {
        const item = await Item.findOne({ _id: req.params.id, isDeleted: false });

        if (!item) {
            return res.status(404).json({ success: false, message: 'Item not found' });
        }

        item.isDeleted = true;
        await item.save();

        res.status(200).json({
            success: true,
            data: {}
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getItems,
    getItem,
    createItem,
    updateItem,
    deleteItem
};
