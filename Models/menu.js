const mongoose = require('mongoose');

const menuItems = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    taste: {
        type: String,
        enum: ['sweet', 'spicy', 'salty', 'sour', 'bitter'],
        required: true,
    },
    is_drink: {
        type: Boolean,
        required: true,
    },
    ingredients: {
      type: [String],
      required: true,
    },
    num_sales: {
        type: Number,
        default: 0,
    },
});


const Menu = mongoose.model('MenuItem', menuItems);
module.exports = Menu;
