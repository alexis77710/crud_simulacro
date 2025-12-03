const express = require('express');
const app = express();
const cors = require('cors');

app.use(cors());
app.use(express.urlencoded({extended:true}));
app.use(express.json());

app.use('/api', require('./routes/producto'));

module.exports = app;


