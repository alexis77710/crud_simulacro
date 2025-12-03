const router = require('express').Router();
const productoController = require('../controllers/producto');
const multipart = require('connect-multiparty');
const md = multipart({uploadDir: './uploads'});

router.post('/save', productoController.save);
router.post('/upload/:id', md, productoController.upload);

module.exports = router;
