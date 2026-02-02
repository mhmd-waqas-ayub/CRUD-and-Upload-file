const mongoose = require('mongoose');

const schema = new mongoose.Schema({
    name: String,
    brand: String,
    category: String,
    price: Number
});

module.exports = mongoose.model('product', schema, 'product');
