const { OFFICIAL_EMAIL } = require('../config/constants');
const { generateFibonacci, filterPrimes, calculateHCF, calculateLCM } = require('../services/mathService');
const { getAIResponse } = require('../services/aiService');

const processRequest = async (req, res) => {
    try {
        const key = req.functionalKey;
        const value = req.functionalValue;
        let data;

        switch (key) {
            case 'fibonacci':
                data = generateFibonacci(value);
                break;
            case 'prime':
                data = filterPrimes(value);
                break;
            case 'lcm':
                data = calculateLCM(value);
                break;
            case 'hcf':
                data = calculateHCF(value);
                break;
            case 'AI':
                data = await getAIResponse(value);
                break;
            default:
                return res.status(400).json({
                    is_success: false,
                    error: 'Invalid functional key'
                });
        }

        res.status(200).json({
            is_success: true,
            official_email: OFFICIAL_EMAIL,
            data: data
        });
    } catch (error) {
        res.status(400).json({
            is_success: false,
            error: error.message
        });
    }
};

module.exports = { processRequest };
