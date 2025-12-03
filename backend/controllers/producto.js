const Producto = require('../models/producto');


const controller ={
save: async (req, res)=> {
    const p = new Producto(req.body);
    p.imagen = null;
    const Stored = await p.save();
    res.status(200).send({producto: Stored});
},

upload: async (req, res)=>{
    const id = req.params.id;
    const name = req.files.imagen.path.split('\\')[1];
    const updated = await Producto.findByIdAndUpdate(id, {imagen: name}, {new:true});
    res.status(200).send({producto: updated});
}
};

module.exports = controller;