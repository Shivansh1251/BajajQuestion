const notFound = (req, res) => {
    res.status(404).json({
        is_success: false,
        error: 'Route not found'
    });
};

const errorHandler = (err, req, res, next) => {
    console.error('Server error:', err);
    
    if (err.message) {
        return res.status(400).json({
            is_success: false,
            error: err.message
        });
    }
    
    res.status(500).json({
        is_success: false,
        error: 'Internal server error'
    });
};

module.exports = { notFound, errorHandler };
