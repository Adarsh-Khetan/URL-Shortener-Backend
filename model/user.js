const mongoose = require('mongoose')

const user_schema = mongoose.Schema({

    username: {
        type: String,
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        unique: true
    },

}, { timestamps: true })

const User = mongoose.model("user", user_schema)
module.exports = User