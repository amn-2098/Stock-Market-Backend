const multer = require('multer');
const path = require('path');

// Set up storage for local uploads (optional, useful for testing)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Directory to save uploaded files
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

// const upload = multer({
//   storage,
//   limits: { fileSize: 50 * 1024 * 1024 }, // 50MB limit
//   fileFilter: (req, file, cb) => {
//     const fileTypes = /jpeg|jpg|png|mp4|mov|avi/;
//     const extname = fileTypes.test(path.extname(file.originalname).toLowerCase());
//     const mimetype = fileTypes.test(file.mimetype);
//     console.log('File Details:', {
//       originalname: file.originalname,
//       mimetype: file.mimetype,
//       extname: path.extname(file.originalname).toLowerCase()
//   });
//     if (mimetype && extname) {
//       return cb(null, true);
//     } else {
//       cb(new Error('File type not supported!'));
//     }
//   },
// }).fields([
//   { name: 'image', maxCount: 1 },
//   { name: 'video', maxCount: 1 },
// ]);

// module.exports = upload;

const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB limit
  fileFilter: (req, file, cb) => {
    // Allowed file extensions and MIME types
    const allowedExtensions = /jpeg|jpg|png|mp4|mov|avi/;
    const allowedMimetypes = /image\/jpeg|image\/png|video\/mp4|video\/quicktime|video\/x-msvideo/;

    const extname = allowedExtensions.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedMimetypes.test(file.mimetype);

    console.log('File Details:', {
      originalname: file.originalname,
      mimetype: file.mimetype,
      extname: path.extname(file.originalname).toLowerCase(),
      isExtensionValid: extname,
      isMimetypeValid: mimetype,
    });

    if (extname && mimetype) {
      return cb(null, true);
    } else {
      cb(new Error('File type not supported!'));
    }
  },
}).fields([
  { name: 'image', maxCount: 1 },
  { name: 'video', maxCount: 1 },
]);

module.exports = upload;