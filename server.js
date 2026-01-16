const express = require('express')
const path = require('path')
const url_route = require('./routes/url_router')

const { connect_mongo_db } = require('./connection')
const URL = require('./model/url')
const static_route = require('./routes/static_router')
const user_route = require('./routes/user')

const app = express()

app.set("view engine", "ejs")
app.set("views", path.resolve('./views'))

app.use(express.json())
app.use(express.urlencoded({extended: true}))

connect_mongo_db("mongodb://127.0.0.1:27017/short_url")
.then(() => console.log("MongoDB connected"))
.catch((err) => console.log(err))

app.use('/url', url_route)
app.use('/', static_route)
app.use('/user', user_route)

app.listen(8001, () => console.log("server started"))