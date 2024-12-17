const express = require('express');
const multer = require('multer');
const router = express.Router();
const itemController = require('../../controllers/products/item.controller');

// // Multer setup for file uploads
// const storage = multer.diskStorage({
//   destination: './uploads/',
//   filename: (req, file, cb) => cb(null, Date.now() + '_' + file.originalname),
// });
// const upload = multer({ storage });

// // Routes
// router.post('/add', upload.single('image'), itemController.createItem);
// router.get('/', itemController.getItems);

// module.exports = router;

router.post('/add', itemController.createItem);
router.get('/', itemController.getItems);

module.exports = router;
