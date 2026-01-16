const User = require('../model/user')

async function user_signup(req, res){

    const {username, email, password} = req.body

    await User.create({
        username,
        password,
        email
    })

    return res.redirect("/")
}

async function user_login(req, res){

    const {email, password} = req.body
    const user = await User.findOne({email, password})

    if(!user) return res.render("login", {err: "Invalid credentials"})

    return res.redirect("/")
}

module.exports = {user_signup, user_login}