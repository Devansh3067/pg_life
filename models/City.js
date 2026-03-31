const mongoose = require('mongoose');

const citySchema = new mongoose.Schema({
    name: { type: String, required: true },
    image: { type: String, required: true } // Jaise: "img/mumbai.png"
});

module.exports = mongoose.model('City', citySchema);