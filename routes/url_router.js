const express = require('express')
const router = express.Router()
const {handle_generate_url, handle_analytics, handle_shortid} = require('../controllers/url')

router.post('/', handle_generate_url)
router.get('/analytics/:short_id', handle_analytics)
router.get('/:short_id', handle_shortid)

module.exports = router

