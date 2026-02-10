const validateRequestBody = (req, res, next) => {
    const body = req.body;
    if (!body || Object.keys(body).length === 0) {
        return res.status(400).json({
            is_success: false,
            error: 'Request body is required'
        });
    }
    next();
};

const validateFunctionalKey = (req, res, next) => {
    const keys = Object.keys(req.body);
    const validKeys = ['fibonacci', 'prime', 'lcm', 'hcf', 'AI'];
    const functionalKeys = keys.filter(key => validKeys.includes(key));
    
    if (functionalKeys.length === 0) {
        return res.status(400).json({
            is_success: false,
            error: 'Request must contain one of: fibonacci, prime, lcm, hcf, AI'
        });
    }
    
    if (functionalKeys.length > 1) {
        return res.status(400).json({
            is_success: false,
            error: 'Request must contain exactly one functional key'
        });
    }
    
    req.functionalKey = functionalKeys[0];
    req.functionalValue = req.body[functionalKeys[0]];
    next();
};

module.exports = { validateRequestBody, validateFunctionalKey };
