const { OFFICIAL_EMAIL } = require('../config/constants');

const healthCheck = (req, res) => {
    res.status(200).json({
        is_success: true,
        official_email: OFFICIAL_EMAIL
    });
};

module.exports = { healthCheck };
