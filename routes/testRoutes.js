const express = require('express')
const { hello2, hello } = require('../controllers/testController')
const router = express.Router()

router.get('/hello', hello)
router.get('/hello2', hello2)

module.exports = router