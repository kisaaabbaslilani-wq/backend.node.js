
const path = require('path');

const uploadImage = (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    // it returns uploaded image URL
    res.json({
      success: true,
      message: 'Image uploaded successfully',
      url: `/uploads/${req.file.filename}`
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Upload failed' });
  }
};

module.exports = { uploadImage };
