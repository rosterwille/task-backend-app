const rateLimit = require('express-rate-limit');

const limit = rateLimit({
    window: 15 * 60 * 1000,
    lagacyHeader: false,
    max: 100,
    standardHeader: true,
    message:"too many request, try agin later",
})
module.exports = limit;