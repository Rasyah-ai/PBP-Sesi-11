const timeAccess = (req, res, next) => {
    const hour = new Date().getHours();

    if (hour < 8 || hour >= 18) {
    return res.status(403).json({
        message: 'API hanya dapat diakses pukul 08.00 - 18.00'
    });
    }

    next();
};

module.exports = timeAccess;
