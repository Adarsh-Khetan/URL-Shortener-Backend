const mongoose = require('mongoose')

async function connect_mongo_db(url) {
    return await mongoose.connect(url)
}

module.exports = {
    connect_mongo_db
}