const mongoose = require ('mongoose');
const app = require('./app');

mongoose.connect('mongodb://localhost:27017/examen')
.then(()=>{
    console.log('conectando a la base de datos');
    app.listen(3700,()=>{
        console.log('servidor escuchando en el puerto 3700');
    })
})
.catch(err=>console.log(err));
