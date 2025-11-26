// routes/imageRoutes.js
const express = require('express');
const router = express.Router();
const { upload } = require('../services/upload');
const { uploadImage } = require('../controllers/imagecontroller');

// Route for uploading single image at once
router.post('/upload-image', upload.single('image'), uploadImage);

module.exports = router;
