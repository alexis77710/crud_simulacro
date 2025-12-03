const mongoose = require ('mongoose');
const Schema = mongoose.Schema;

const ProductoSchema = Schema({
    nombre: String,
    imagen: String
})

module.exports = mongoose.model('Producto', ProductoSchema);