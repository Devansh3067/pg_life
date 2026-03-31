const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
    name: String,
    address: String,
    city: String,
    rent: Number,
    gender: String,
    rating: Number,
    image: String
});

module.exports = mongoose.model('Property', propertySchema);