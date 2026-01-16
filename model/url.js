const mongoose = require('mongoose')

const url_schema = new mongoose.Schema({

    short_id: {
        type: String,
        required: true,
        unique: true
    },

    real_url: {
        type: String,
        required: true
    },

    vis_history: [{time_stamp: {type: Number}}]
}, {timestamps: true})

const URL = mongoose.model('url', url_schema)

module.exports = URL