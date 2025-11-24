const express = require('express');
const router = express.Router();
const { downloadFile } = require('../controllers/downloadFile.controller');

router.post('/', downloadFile);
module.exports = router;