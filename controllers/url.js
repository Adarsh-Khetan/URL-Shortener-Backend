const shortid = require('shortid')
const URL = require('../model/url')

async function handle_generate_url(req, res) {
    
    const body = req.body
    if(!body.url) return res.status(400).json({err: "url required"})

    const short_id = shortid.generate()

    await URL.create({
        short_id: short_id,
        real_url: body.url,
        vis_history: []
    })

    return res.render("home", {"short_id" : short_id})
}

async function handle_shortid(req,res){

    const short_id = req.params.short_id

    const entry = await URL.findOneAndUpdate(
    { short_id },
    { $push: { vis_history: { timestamp: Date.now() } } },
    { new: true }
    )

    if (!entry) {
        return res.status(404).json({ error: "Short URL not found" });
    }

    res.redirect(entry.real_url)
}


async function handle_analytics(req, res) {

    const short_id = req.params.short_id
    const result = await URL.findOne({short_id})

    return res.json({total_clicks: result.vis_history.length, analytics: result.vis_history})
}

module.exports = {
    handle_generate_url,
    handle_analytics,
    handle_shortid
}