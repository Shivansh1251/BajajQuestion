const express = require('express');
const router = express.Router();
const { processRequest } = require('../controllers/bfhlController');
const { validateRequestBody, validateFunctionalKey } = require('../middleware/validator');

router.post('/', validateRequestBody, validateFunctionalKey, processRequest);

module.exports = router;
