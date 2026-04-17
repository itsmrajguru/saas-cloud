const express = require('express');
const router = express.Router();
const multer = require('multer');
const fileController = require('../controllers/fileController');

const upload = multer({ storage: multer.memoryStorage() });

router.post('/upload', upload.single('file'), fileController.uploadFile);

router.get('/download/:fileName', fileController.downloadFile);
router.get('/files', fileController.getFiles);

module.exports = router;
